import { connect } from "mongoose";

const connection: { isConnected?: number } = {};

const dbConnect = async () => {
  try {
    if (connection.isConnected) {
      return;
    }
    const db = await connect(process.env.MONGODB_URI!);
    connection.isConnected = db.connections[0].readyState;
    console.log('-------- Database connected --------');
  } catch (err) {
    throw new Error("Error in connecting to mongodb");
  }
};

export default dbConnect;
