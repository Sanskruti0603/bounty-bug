const validation = {
  signupValidation: {
    firstName: "required",
    lastName: "required",
    email: "required|email",
  },
  loginValidation: {
    password: "required",
    email: "required|email",
  },
};

export default validation;
