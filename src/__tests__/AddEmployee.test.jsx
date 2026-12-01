import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import userEvent from "@testing-library/user-event";

import AddEmployee from "../pages/AddEmployee";
import { EmployeeProvider } from "../context/EmployeeContext";

describe("AddEmployee Component", () => {
  it("should render the Add New Employee heading", () => {
    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Add New Employee" }),
    ).toBeInTheDocument();
  });

  it("should allow users to type in the First Name field", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    const firstNameInput = screen.getByPlaceholderText("Enter first name");

    await user.type(firstNameInput, "Rohit");

    expect(firstNameInput).toHaveValue("Rohit");
  });

  it("should show success message after form submission", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    const submitButton = screen.getByRole("button", {
      name: "Add Employee",
    });

    await user.click(submitButton);

    expect(
      screen.getByText("Employee added successfully!"),
    ).toBeInTheDocument();
  });

  it("should reset form fields after successful submission", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    const firstNameInput = screen.getByPlaceholderText("Enter first name");
    const emailInput = screen.getByPlaceholderText("Enter email address");

    await user.type(firstNameInput, "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(emailInput, "rohit@example.com");
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(firstNameInput).toHaveValue("");
    expect(emailInput).toHaveValue("");
  });

  it("should clear form fields when Reset button is clicked", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    const firstNameInput = screen.getByPlaceholderText("Enter first name");
    const emailInput = screen.getByPlaceholderText("Enter email address");

    await user.type(firstNameInput, "Rohit");
    await user.type(emailInput, "rohit@example.com");

    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(firstNameInput).toHaveValue("");
    expect(emailInput).toHaveValue("");
  });

  it("should not submit the form when required fields are empty", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when email format is invalid", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit123",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    const emailInput = screen.getByPlaceholderText("Enter email address");

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(emailInput).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when age is below 18", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );

    const ageInput = screen.getByPlaceholderText("Enter age");
    await user.type(ageInput, "15");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(ageInput).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when age is above 60", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );

    const ageInput = screen.getByPlaceholderText("Enter age");
    await user.type(ageInput, "65");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(ageInput).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when phone number has less than 10 digits", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    const phoneInput = screen.getByPlaceholderText("Enter phone number");

    await user.type(phoneInput, "987654321");

    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(phoneInput).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when phone number has more than 10 digits", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    const phoneInput = screen.getByPlaceholderText("Enter phone number");

    await user.type(phoneInput, "98765432101");

    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(phoneInput).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when gender is not selected", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    const genderDropdown = dropdowns[0];

    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(genderDropdown).toHaveValue("");
    expect(genderDropdown).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should prevent submission when department is not selected", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");

    const departmentDropdown = dropdowns[1];

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(departmentDropdown).toHaveValue("");
    expect(departmentDropdown).toBeInvalid();

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });

  it("should clear success message when user starts typing again", async () => {
    const user = userEvent.setup();

    render(
      <EmployeeProvider>
        <AddEmployee />
      </EmployeeProvider>,
    );

    await user.type(screen.getByPlaceholderText("Enter first name"), "Rohit");
    await user.type(screen.getByPlaceholderText("Enter last name"), "Kumar");
    await user.type(
      screen.getByPlaceholderText("Enter email address"),
      "rohit@example.com",
    );
    await user.type(screen.getByPlaceholderText("Enter age"), "25");

    const dropdowns = screen.getAllByRole("combobox");

    await user.selectOptions(dropdowns[0], "male");
    await user.selectOptions(dropdowns[1], "Engineering");

    await user.type(
      screen.getByPlaceholderText("Enter phone number"),
      "9876543210",
    );
    await user.type(
      screen.getByPlaceholderText("Enter address"),
      "Kanpur, India",
    );

    await user.click(screen.getByRole("button", { name: "Add Employee" }));

    expect(
      screen.getByText("Employee added successfully!"),
    ).toBeInTheDocument();

    const firstNameInput = screen.getByPlaceholderText("Enter first name");

    await user.type(firstNameInput, "A");

    expect(
      screen.queryByText("Employee added successfully!"),
    ).not.toBeInTheDocument();
  });
});
