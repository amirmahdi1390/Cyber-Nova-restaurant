let inputsList = [
    {
      label: "Food Name",
      type: "text",
      id: "foodName",
      className: "form-input",
      placeholder: "Enter futuristic food name",
      requiredText: "please enter a name for your product",
    },
    {
      label: "Description",
      type: "textarea",
      id: "foodDescription",
      className: "form-textarea",
      placeholder: "Describe your cyber culinary creation...",
      requiredText: "please tell me a little about your product",
    },
    {
      label: "Price ($)",
      type: "number",
      id: "foodPrice",
      className: "form-input",
      placeholder: "0.00",
      requiredText: "please set the price for your product",
    },
    {
      label: "Category",
      type: "select",
      id: "foodCategory",
      className: "form-select",
      placeholder: "",
      requiredText: "please select the products category",
      options: [
        { value: "", text: "Select a category" },
        { value: "quantum", text: "Quantum Cuisine" },
        { value: "cyber", text: "Cyber Specialties" },
        { value: "hologram", text: "Hologram Desserts" },
        { value: "neon", text: "Neon Beverages" },
        { value: "matrix", text: "Matrix Snacks" },
      ],
    },
    {
      label: "Image URL",
      type: "url",
      id: "foodImage",
      className: "form-input",
      placeholder: "https://example.com/image.jpg",
      requiredText: "please provide an image URL for your product",
    },
    {
      label: "Ingredients",
      type: "textarea",
      id: "foodIngredients",
      className: "form-textarea",
      placeholder: "List the futuristic ingredients...",
      requiredText: "",
    },
  ];
  
  export default inputsList;
  