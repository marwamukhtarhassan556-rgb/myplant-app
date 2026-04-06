'use client';
import { useParams } from 'next/navigation';
import { Alert } from 'react-bootstrap';

export default function WateringSchedule() {
  const { plantId } = useParams();

  return (
    <Alert variant="info">
      💧 جدول ري النبات رقم {plantId}:<br />
      - الاثنين: 8 صباحاً<br />
      - الخميس: 6 مساءً
    </Alert>
  );
}