
const params = new URLSearchParams(window.location.search);

const product = params.get("product");
const service = params.get("service");

const messageField = document.getElementById("message");

if (product && service && messageField && !messageField.value.trim()) {
  const enquiryMessages = {
    deployment: (product) =>
      `Hello,

I'm interested in having the ${product} deployed.

I'd like to discuss the setup and publishing process.`,

    customization: (product) =>
      `Hello,

I'm interested in customizing the ${product}.

I'd like to discuss the changes I'd like to make and the available options.`
  };

  const createMessage = enquiryMessages[service.toLowerCase()];

  if (createMessage) {
    messageField.value = createMessage(product);
  }
}
