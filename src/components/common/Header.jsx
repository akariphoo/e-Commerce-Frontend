import React, { useContext, useEffect, useState } from 'react';
import { Navbar, Nav, Container, Badge, Form, FormControl } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Logo from '../../assets/images/logo.png';
import { apiUrl } from './http';
import { CartContext } from '../context/Cart';

const Header = () => {
    const [categories, setCategories] = useState([]);
    const { getQty } = useContext(CartContext);

    const fetchCategories = async () => {
        const res = await fetch(`${apiUrl}/get-categories`);
        const result = await res.json();
        if (result.status === 200) setCategories(result.data);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <header className="shadow-sm sticky-top bg-white">
            <Container className="d-flex align-items-center justify-content-between py-2">
                {/* Logo */}
                <Link to="/">
                    <img src={Logo} alt="Logo" height="50" />
                </Link>

                {/* Search */}
                <Form className="d-none d-md-flex flex-grow-1 mx-4">
                    <FormControl
                        type="search"
                        placeholder="Search products..."
                        className="me-2"
                    />
                </Form>

                {/* Navigation */}
                <Nav className="align-items-center">
                    {categories.map(cat => (
                        <Nav.Link key={cat.id} as={Link} to={`/shop?category=${cat.id}`}>
                            {cat.name}
                        </Nav.Link>
                    ))}
                    <Nav.Link as={Link} to="/account" className="ms-3">
                        <i className="bi bi-person fs-5"></i>
                    </Nav.Link>
                    <Nav.Link as={Link} to="/cart" className="ms-3 position-relative">
                        <i className="bi bi-bag fs-5"></i>
                        {getQty() > 0 && (
                            <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                                {getQty()}
                            </Badge>
                        )}
                    </Nav.Link>
                </Nav>
            </Container>
        </header>
    );
};

export default Header;
