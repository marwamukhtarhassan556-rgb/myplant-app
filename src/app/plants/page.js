'use client';
import Link from 'next/link';
import { Card, Button, Row, Col } from 'react-bootstrap';

const plants = [
  { id: 1, name: 'صبار', type: 'عصاري' },
  { id: 2, name: 'بوتس', type: 'ورقي' },
  { id: 3, name: 'ألوفيرا', type: 'طبي' },
];

export default function PlantsList() {
  return (
    <div>
      <h2 className="mb-4">🌿 نباتاتي</h2>
      <Row>
        {plants.map((plant) => (
          <Col md={4} key={plant.id} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{plant.name}</Card.Title>
                <Card.Text>{plant.type}</Card.Text>
                <Link href={`/plants/${plant.id}`} passHref legacyBehavior>
                  <Button variant="outline-success" size="sm">
                    عرض التفاصيل
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}