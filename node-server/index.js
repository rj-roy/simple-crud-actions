const express = require('express');
const app = express();
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
const uri = "mongodb+srv://nmongo1:newongo1F@cluster0.vojible.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

const run = async () => {
    try {
        await client.connect();
        const db = await client.db("simpleCrud");
        const usersCollection = await db.collection('users');

        app.get('/users', async (req, res) => {
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });

        app.get('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const user = await usersCollection.findOne(query);
            console.log(id, 'userId');
            res.send(user);
        });

        app.post('/users', async (req, res) => {
            const newUser = req.body;
            console.log("user to be inserted", newUser);
            const result = await usersCollection.insertOne(newUser);
            console.log("result", result);
            res.send(result);
        });

        app.patch('/users/:id', async (req, res) => {
            const id = req.params.id;
            const filter = {
                _id: new ObjectId(id)
            };
            const modifiedUser = req.body;
            const updatedDocument = {
                $set: {
                    name: modifiedUser.name,
                    email: modifiedUser.email,
                    role: modifiedUser.role,
                },
            };
            const result = await usersCollection.updateOne(filter, updatedDocument);
            res.send(result);
        });

        app.delete('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            };
            const user = await usersCollection.deleteOne(query);
            res.send(user);
        });


        await client.db('admin').command({ ping: 1 });
        console.log("pingged succeed");
    }
    finally {
        //
    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send("simple crud serving");
});
app.listen(port, () => {
    console.log(`crud server is on port: ${port}`);
});