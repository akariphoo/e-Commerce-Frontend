import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import LogoBlack from '../../assets/images/logo-white.png';

const Footer = () => {
    return (
        <footer className="bg-dark text-light pt-5">
            <Container>
                <Row className="mb-4">
                    {/* Logo & About */}
                    <Col md={3} className="mb-3">
                        <img src={LogoBlack} width={150} alt="Logo" />
                        <p className="mt-3 small">
                            FashionHub is your trusted online fashion store, offering the latest trends for Men, Women, and Kids. Quality, style, and affordability — all in one place.
                        </p>
                        <div className="d-flex gap-2 mt-2">
                            <a href="#" className="text-light"><FaFacebookF /></a>
                            <a href="#" className="text-light"><FaInstagram /></a>
                            <a href="#" className="text-light"><FaTwitter /></a>
                            <a href="#" className="text-light"><FaLinkedinIn /></a>
                        </div>
                    </Col>

                    {/* Categories */}
                    <Col md={3} className="mb-3">
                        <h5>Categories</h5>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-light text-decoration-none">Kids</a></li>
                            <li><a href="#" className="text-light text-decoration-none">Women</a></li>
                            <li><a href="#" className="text-light text-decoration-none">Men</a></li>
                        </ul>
                    </Col>

                    {/* Quick Links */}
                    <Col md={3} className="mb-3">
                        <h5>Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/login" className="text-light text-decoration-none">Login</a></li>
                            <li><a href="/register" className="text-light text-decoration-none">Register</a></li>
                            <li><a href="/shop" className="text-light text-decoration-none">Shop</a></li>
                            <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
                        </ul>
                    </Col>

                    {/* Contact */}
                    <Col md={3} className="mb-3">
                        <h5>Contact Us</h5>
                        <p className="small mb-1">📞 +91-95XXXXXXX</p>
                        <p className="small mb-1">✉️ info@example.com</p>
                        <p className="small mb-0">🏢 123 Street, City, Country</p>
                    </Col>
                </Row>

                <Row className="border-top pt-3 mt-3 text-center">
                    <Col>
                        <p className="small mb-0">&copy; 2025 AKP. All Rights Reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
