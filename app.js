import { MongoClient } from "mongodb";

const getFullName = (firstName, lastName) => `${firstName} ${lastName}`;

const fetchDataAsync = async () => {
  const uri = "mongodb://127.0.0.1:27017";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("comp308_lab");
    const collection = db.collection("exercise1kevin");

    const result = await collection.findOne({});

    if (!result) throw new Error("No document found in MongoDB.");

    // Handle both cases: separate fields OR one fullName field
    if (result.firstName && result.lastName) {
      return { firstName: result.firstName, lastName: result.lastName };
    } else if (result.fullName) {
      // Split the fullName into first and last name (basic assumption)
      const [firstName, lastName] = result.fullName.split(" ");
      return { firstName, lastName };
    } else {
      throw new Error("Document does not contain name fields.");
    }
  } catch (error) {
    throw new Error("Error: " + error.message);
  } finally {
    await client.close();
  }
};

fetchDataAsync()
  .then((data) => {
    const fullName = getFullName(data.firstName, data.lastName);
    console.log("Full Name:", fullName);
  })
  .catch((error) => {
    console.error(error.message);
  });
