// Worker with syntax errors

export default {
  async fetch(request: Request): Promise<Response> {
    // Unclosed object
    const data = {
      name: "test",
      value: 123

    // Missing string terminator  
    const message = "Hello world

    // Invalid operator
    const x = +++5;

    return new Response(message);
  }
};
