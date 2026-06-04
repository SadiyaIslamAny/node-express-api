"use client";
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  Surface,
  TextArea,
  TextField,
} from "@heroui/react";
import React from "react";

const NewUsersPage = () => {
    const onSubmit = async(e) =>{
      e.preventDefault();
    const formData = new FormData(e.target)
    const newUsers = Object.fromEntries(formData.entries());
    console.log(newUsers)

    // TODO: send new user data to the server
    const res = await fetch('http://localhost:8000/users',{
        method: 'POST',
        headers:{
            'Content-Type': 'application/Json'
        },
        body: JSON.stringify(newUsers)
    })
    const createdUser = await res.json();
    console.log(createdUser)
    }
    return (
        <div>
            <h2>create a new user</h2>
            <Form onSubmit={onSubmit}>
          <Fieldset className="w-full">
            <Fieldset.Legend>Profile Settings</Fieldset.Legend>
            <Description>Update your profile information.</Description>
            <Fieldset.Group>
              <TextField
                isRequired
                name="name"
                validate={(value) => {
                  if (value.length < 3) {
                    return "Name must be at least 3 characters";
                  }
                  return null;
                }}
              >
                <Label>Name</Label>
                <Input placeholder="John Doe" variant="secondary" />
                <FieldError />
              </TextField>
              <TextField isRequired name="email" type="email">
                <Label>Email</Label>
                <Input placeholder="john@example.com" variant="secondary" />
                <FieldError />
              </TextField>
              
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button type="submit">
                <FloppyDisk />
                Create Users
              </Button>
              <Button type="reset" variant="tertiary">
                Cancel
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
        </div>
    );
};

export default NewUsersPage;