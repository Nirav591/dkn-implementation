import request from "supertest";
import app from "../src/app";
import prisma from "../src/db";

const loginAs = async (email: string, role: string) => {
  const res = await request(app).post("/api/auth/login").send({ email, role });
  return res.body.token as string;
};

beforeAll(() => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || "test-secret";
});

afterAll(async () => {
  await prisma.auditEntry.deleteMany({});
  await prisma.tagList.deleteMany({});
  await prisma.knowledgeAsset.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.$disconnect();
});

describe("Assets API", () => {
  it("POST /api/assets without title returns 400", async () => {
    const token = await loginAs("consultant1@example.com", "CONSULTANT");

    const res = await request(app)
      .post("/api/assets")
      .set("Authorization", `Bearer ${token}`)
      .send({
        domain: "Data",
        tags: ["etl"],
        description: "Missing title"
      });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/title/i);
  });

  it("PUT /api/assets/:id/approve with consultant token returns 403", async () => {
    const token = await loginAs("consultant2@example.com", "CONSULTANT");

    const createRes = await request(app)
      .post("/api/assets")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Sample Asset",
        domain: "Cloud",
        tags: ["aws"],
        description: "Test asset",
        fileUrl: "http://example.com/asset.pdf"
      });

    const assetId = createRes.body.id;

    const approveRes = await request(app)
      .put(`/api/assets/${assetId}/approve`)
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(approveRes.status).toBe(403);
    expect(approveRes.body.error).toMatch(/role/i);
  });
});
