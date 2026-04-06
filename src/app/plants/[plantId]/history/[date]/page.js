'use client';
import { useParams } from 'next/navigation';
import { Card } from 'react-bootstrap';

export default function WateringHistory() {
  const { plantId, date } = useParams();

  return (
    <Card className="bg-light">
      <Card.Body>
        📅 سجل الري للنبات {plantId} في تاريخ {date}:<br />
        - تم الري في 8:00 صباحاً ✅
      </Card.Body>
    </Card>
  );
}