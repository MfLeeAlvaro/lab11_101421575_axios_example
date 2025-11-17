import React, { Component } from 'react';
import { Card, Row, Col, Badge } from 'react-bootstrap';

class PersonListFetch extends Component {
    //Define state default values
    state = {
        persons: [],
        loading: true,
        error: null
    }

    //Component Lifecycle Callback
    componentDidMount() {
        fetch(`https://randomuser.me/api/?results=10`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Network response was not ok');
                }
                return res.json();
            })
            .then(data => {
                console.log(data);
                const persons = data.results;
                this.setState({ persons, loading: false });
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                this.setState({ error: error.message, loading: false });
            });
    }

    render() {
        const { persons, loading, error } = this.state;

        if (loading) {
            return <div className="loading">Loading users...</div>;
        }

        if (error) {
            return <div className="error">Error: {error}</div>;
        }

        return (
            <div>
                <h2 className="mb-4">User List (Using Fetch API)</h2>
                <Row>
                    {persons.map((person, index) => (
                        <Col key={index} md={6} lg={4}>
                            <Card className="user-card">
                                <div className="user-header">
                                    {person.name.title} {person.name.first} {person.name.last}
                                </div>
                                <Card.Body className="user-body">
                                    <div className="text-center mb-3">
                                        <img
                                            src={person.picture.large}
                                            alt={`${person.name.first} ${person.name.last}`}
                                            className="user-image"
                                        />
                                    </div>
                                    <div className="user-info">
                                        <strong>User Name:</strong> {person.login.username}
                                    </div>
                                    <div className="user-info">
                                        <strong>Gender:</strong> 
                                        <Badge bg={person.gender === 'male' ? 'primary' : 'danger'} className="ms-2">
                                            {person.gender.toUpperCase()}
                                        </Badge>
                                    </div>
                                    <div className="user-info">
                                        <strong>Email:</strong> {person.email}
                                    </div>
                                    <div className="user-info">
                                        <strong>Phone:</strong> {person.phone}
                                    </div>
                                    <div className="user-info">
                                        <strong>Cell:</strong> {person.cell}
                                    </div>
                                    <div className="user-info">
                                        <strong>Location:</strong> {person.location.city}, {person.location.country}
                                    </div>
                                    <div className="user-info">
                                        <strong>Address:</strong> {person.location.street.number} {person.location.street.name}, {person.location.city}, {person.location.state}, {person.location.country} - {person.location.postcode}
                                    </div>
                                    <div className="user-info">
                                        <strong>Time Zone:</strong> {person.location.timezone.description}
                                    </div>
                                    <div className="user-info">
                                        <strong>Birth Date:</strong> {new Date(person.dob.date).toLocaleDateString()} (Age: {person.dob.age})
                                    </div>
                                    <div className="user-info">
                                        <strong>Register Date:</strong> {new Date(person.registered.date).toLocaleDateString()}
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        );
    }
}

export default PersonListFetch;

