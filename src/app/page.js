import { Button, Card } from 'react-bootstrap';

export default function Home() {
  return (
    <Card className="text-center p-4 border-0 shadow-sm">
      <h1 className="text-success">🌱 مرحباً بك في نبتتي</h1>
      <p>بيتك محتاج شوية أخضر! ابدأ بإضافة أول نبتة لك</p>
      <div className="mt-3">
        <Button href="/plants" variant="success" size="lg">
          ➕ أضف نبات الآن
        </Button>
      </div>
    </Card>
  );
}