// src/config.js

 const BASE_URL = "https://sriram-coaters-new.onrender.com";
//const BASE_URL = "http://localhost:9001";

const API_ENDPOINTS = {
  PRODUCTS: {
    ALL: `${BASE_URL}/products/all`,
    BYID: `${BASE_URL}/products`,
    UPDATE: `${BASE_URL}/products/update`,
    DELETE: `${BASE_URL}/products/delete`,
    ADD: `${BASE_URL}/products/add`,
  },

  EMP: {
    // Add a worker
    ADD: `${BASE_URL}/employees/add`,

    // View all employees (if needed)
    ALL: `${BASE_URL}/employees/getAll`,

    // View workers by app id (1 = carpenter, 2 = painter)
    BYAPPID: `${BASE_URL}/employees/getAll`, // use like: /employees/appid/1

    // Delete worker
    DELETE: `${BASE_URL}/employees/delete`, // /delete/{id}

    // Update worker
    UPDATE: `${BASE_URL}/employees/update`,

    // Book an employee for a job
    BOOKEMP: `${BASE_URL}/employees/book`,

    // List booked workers
    BOOKED: `${BASE_URL}/employees/booked`,
  },
};

export default API_ENDPOINTS;
