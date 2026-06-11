/**
 * API client for chat functionality
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Send a message to the chat API and get a response
 *
 * @param {string} message - User's message
 * @param {Array} history - Previous messages in the conversation
 * @returns {Promise<Object>} - Response from the API
 */
export const sendMessage = async (message, history = []) => {
  try {
    console.log(`Sending request to ${API_URL}/api/chat`);

    const response = await fetch(`${API_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        history,
      }),
    });
    if (!response.ok) {
      let errorMessage = `HTTP error! Status: ${response.status}`;

      try {
        const errorData = await response.json();
		console.log(errorData);
        errorMessage = errorData.error || errorMessage;
      } catch (jsonError) {
        console.error("Error parsing error response:", jsonError);
      }

      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error("Error sending message to API:", error);
    throw error;
  }
};
