import React from 'react';
import { Container, Nav, Navbar, Tab, Tabs } from 'react-bootstrap';
import PersonList from './PersonList';
import PersonListFetch from './PersonListFetch';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Lab 11 - Axios and Fetch API</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">User List</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      
      <Container className="mt-4">
        <Tabs defaultActiveKey="axios" id="api-tabs" className="mb-3">
          <Tab eventKey="axios" title="Using Axios">
            <PersonList />
          </Tab>
          <Tab eventKey="fetch" title="Using Fetch API">
            <PersonListFetch />
          </Tab>
        </Tabs>
      </Container>
    </div>
  );
}

export default App;

