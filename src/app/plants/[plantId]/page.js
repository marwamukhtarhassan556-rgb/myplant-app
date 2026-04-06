'use client';
import Link from 'next/link';
import { Card, Nav } from 'react-bootstrap';
import { useParams } from 'next/navigation';

export default function PlantDetails() {
  const { plantId } = useParams();

  return (
    <Card>
      <Card.Body>
        <Card.Title>🌱 تفاصيل النبات رقم {plantId}</Card.Title>
        <Nav variant="tabs" className="mt-3">
          <Nav.Item>
            <Link href={`/plants/${plantId}/watering`} passHref legacyBehavior>
              <Nav.Link>💧 جدول الري</Nav.Link>
            </Link>
          </Nav.Item>
          <Nav.Item>
            <Link href={`/plants/${plantId}/history/2025-04-06`} passHref legacyBehavior>
              <Nav.Link>📅 سجل الري</Nav.Link>
            </Link>
          </Nav.Item>
        </Nav>
      </Card.Body>
    </Card>
  );
}