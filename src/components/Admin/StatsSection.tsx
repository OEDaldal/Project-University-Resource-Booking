import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { useBookings } from '../../context/useBookings';
import { useResources } from '../../context/useResources';

const StatsSection: React.FC = () => {
  const { bookings } = useBookings();
  const { resources } = useResources();

  // Calculate booking statistics
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
  const approvedBookings = bookings.filter((b) => b.status === 'approved').length;
  const rejectedBookings = bookings.filter((b) => b.status === 'rejected').length;

  // Calculate most booked resource
  const bookingsByResource = resources.map((resource) => ({
    name: resource.title,
    bookings: bookings.filter((b) => b.resourceTitle === resource.title && b.status === 'approved')
      .length,
  }));

  const mostBooked = bookingsByResource.reduce(
    (prev, current) => (prev.bookings > current.bookings ? prev : current),
    { name: 'None', bookings: 0 }
  );

  return (
    <div className="stats-container">
      <Row className="g-4">
        <Col md={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Total Resources</h6>
              <h3>{resources.length}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Total Bookings</h6>
              <h3>{totalBookings}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Pending Requests</h6>
              <h3>{pendingBookings}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Approved Bookings</h6>
              <h3>{approvedBookings}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted mb-3">Booking Status Distribution</h6>
              <div className="progress" style={{ height: '25px' }}>
                <div
                  className="progress-bar bg-warning"
                  style={{ width: `${(pendingBookings / totalBookings) * 100}%` }}
                >
                  Pending ({pendingBookings})
                </div>
                <div
                  className="progress-bar bg-success"
                  style={{ width: `${(approvedBookings / totalBookings) * 100}%` }}
                >
                  Approved ({approvedBookings})
                </div>
                <div
                  className="progress-bar bg-danger"
                  style={{ width: `${(rejectedBookings / totalBookings) * 100}%` }}
                >
                  Rejected ({rejectedBookings})
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Most Requested Resource</h6>
              <h4>{mostBooked.name}</h4>
              <p className="text-muted mb-0">{mostBooked.bookings} approved bookings</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default StatsSection;
