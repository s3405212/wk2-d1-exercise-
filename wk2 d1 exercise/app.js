const { MongoClient } = require('mongodb');

// nodemongo is the database name
const url = 'mongodb://localhost:27017';
const dbName = 'nodemongo';

async function main() {
    const client = new MongoClient(url);

    try {
        // Connect to MongoDB
        await client.connect();
        const dbo = client.db(dbName);

        // Step 1: Create database
        // console.log('Database created!');

        // Step 2: Create collection
        // await dbo.createCollection('customers');
        // console.log('Collection created!');

        // Step 3: Insert one document
        // const custData = { name: 'Westcliff Inc', address: 'Irvine, CA' };
        // await dbo.collection('customers').insertOne(custData);
        // console.log('1 document inserted');

        // Step 4: Insert many documents
        // const custData = [
        //     { name: 'John', address: 'Highway 71' },
        //     { name: 'Peter', address: 'Lowstreet 4' },
        //     { name: 'Amy', address: 'Apple st 652' },
        //     { name: 'Hannah', address: 'Mountain 21' },
        //     { name: 'Michael', address: 'Valley 345' },
        //     { name: 'Sandy', address: 'Ocean blvd 2' },
        //     { name: 'Betty', address: 'Green Grass 1' },
        //     { name: 'Richard', address: 'Sky st 331' },
        //     { name: 'Susan', address: 'One way 98' },
        //     { name: 'Vicky', address: 'Yellow Garden 2' },
        //     { name: 'Ben', address: 'Park Lane 38' },
        //     { name: 'William', address: 'Central st 954' },
        //     { name: 'Chuck', address: 'Main Road 989' },
        //     { name: 'Viola', address: 'Sideway 1633' }
        // ];
        // const insertResult = await dbo.collection('customers').insertMany(custData);
        // console.log('Number of documents inserted: ' + insertResult.insertedCount);

        // Step 5: Find one document
        // const findOneResult = await dbo.collection('customers').findOne({});
        // console.log(findOneResult.name);

        // Step 6: Find documents with a query
        // const query = { address: 'Park Lane 38' };
        // const findResult = await dbo.collection('customers').find(query).toArray();
        // console.log(findResult);

        // Step 7: Sort documents by name
        // const mysort = { name: 1 };
        // const sortResult = await dbo.collection('customers').find().sort(mysort).toArray();
        // console.log(sortResult);

        // Step 8: Delete one document
        // const deleteQuery = { address: 'Mountain 21' };
        // await dbo.collection('customers').deleteOne(deleteQuery);
        // console.log('1 document deleted');

        // Step 9: Update one document
        const myquery = { address: 'Valley 345' };
        const newvalues = { $set: { name: 'Mickey', address: 'Canyon 123' } };
        await dbo.collection('customers').updateOne(myquery, newvalues);
        console.log('1 document updated');
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

main();
