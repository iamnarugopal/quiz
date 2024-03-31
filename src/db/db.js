import mongoose from "mongoose";

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('Mongo Connection successfully');
  } catch (err) {
    throw new Error("Error in connecting to mongodb");
  }
};

export default connect;