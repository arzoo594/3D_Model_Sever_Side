const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
var cors = require("cors");

const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://3D-Modal-Web:Lqbga4A7Vo5gl6Vs@cluster0.9a0hyyx.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Hello Worlds!");
});

async function run() {
  try {
    await client.connect();

    const modalDB = client.db("modal_3D");
    const modalCollection = modalDB.collection("modal");

    // post data
    app.post("/modals", async (req, res) => {
      const newModal = req.body;
      const result = await modalCollection.insertOne(newModal);
      res.send(result);
    });

    // get data id
    app.get("/modals/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await modalCollection.findOne(query);
      res.send(result);
    });

    app.get("/models", async (req, res) => {
      const cursor = modalCollection.find().sort().limit(6);
      const result = await cursor.toArray();
      res.send(result);
    });
    app.get("/models-all", async (req, res) => {
      const cursor = modalCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    // update data
    app.patch("/modals/:id", async (req, res) => {
      const id = req.params.id;
      const updatedFields = req.body;
      const query = { _id: new ObjectId(id) };
      const update = {
        $set: updatedFields,
      };
      const result = await modalCollection.updateOne(query, update);
      res.send(result);
    });

    // delete data

    app.delete("/modals/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await modalCollection.deleteOne(query);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
