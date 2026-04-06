'use client';

import Link from 'next/link';
import { Container, Navbar as BsNavbar, Nav } from 'react-bootstrap';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <BsNavbar bg="success" variant="dark" expand="lg">
      <Container>
        <Link href="/" passHref legacyBehavior>
          <BsNavbar.Brand>🌿 نبتتي</BsNavbar.Brand>
        </Link>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link href="/" passHref legacyBehavior>
              <Nav.Link active={pathname === '/'}>الرئيسية</Nav.Link>
            </Link>
            <Link href="/plants" passHref legacyBehavior>
              <Nav.Link active={pathname === '/plants'}>نباتاتي</Nav.Link>
            </Link>
            <Link href="/profile" passHref legacyBehavior>
              <Nav.Link active={pathname === '/profile'}>حسابي</Nav.Link>
            </Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}