import { ActionFunctionArgs, json } from "@remix-run/node";
import axios from "axios";

export const action = async ({ request }: ActionFunctionArgs) => {
  if (request.method !== "POST") {
    return json({ message: "Method not allowed" }, { status: 405 });
  }

  try {
    const body = await request.json();
    console.log("SSR: Sending payload to backend:", body);

    // Using the IP address as specified by user in their manual edit
    const response = await axios.post(
      `${process.env.VITE_BASE_URL}/send-mail-request`,
      body,
    );

    console.log("SSR: Backend Response:", response.data);

    return json(response.data);
  } catch (error: any) {
    console.error("SSR: Error calling backend:", error.message);
    return json(
      { message: error.response?.data?.message || "Failed to send mail" },
      { status: error.response?.status || 500 },
    );
  }
};
