/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * StatsSection in Admin Dashboard
 *
 * UPDATE:
 * component now calls the dedicated backend stats endpoints:
 *     - `/api/stats/summary` for global counts
 *     - `/api/stats/bookings-by-resource` for per-resource booking counts
 *
 */

import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { api } from '../../api';

interface SummaryStats {
  total_users: number;
  total_resources: number;
  total_bookings: number;
  pending_bookings: number;
  approved_bookings: number;
  rejected_bookings: number;
}

interface ResourceStat {
  resource_id: number;
  resource_title: string;
  booking_count: number;
}

const StatsSection: React.FC = () => {
  const [summary, setSummary] = useState<SummaryStats | null>(null);
  const [byResource, setByResource] = useState<ResourceStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    /**
     * UPDATE:
     *  This effect fetches stats from the backend using the shared `api` helper.
     */
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        // GET /api/stats/summary and /api/stats/bookings-by-resource
        const [summaryData, byResourceData] = await Promise.all([
          api.getStatsSummary(),
          api.getBookingsByResource(),
        ]);

        setSummary(summaryData);
        setByResource(byResourceData.resources);
      } catch (err: any) {
        console.error('[StatsSection] Failed to fetch stats:', err);
        setError(err.message ?? 'Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-3 text-center">
        {/* UPDATE: show a simple loading state while stats are being fetched */}
        <Spinner animation="border" size="sm" /> <span className="ms-2">Loading stats...</span>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <Alert variant="danger" className="m-3">
        {/* UPDATED: surface server or network errors to the admin */}
        {error || 'Failed to load statistics'}
      </Alert>
    );
  }

  const mostBooked = byResource[0];

  const totalCount = summary.approved_bookings + summary.rejected_bookings + summary.pending_bookings;

  const pendingPct = totalCount > 0 ? ((summary.pending_bookings / totalCount) * 100) : 0;
  const approvedPct = totalCount > 0 ? ((summary.approved_bookings / totalCount) * 100) : 0;
  //const rejectedPct = totalCount > 0 ? ((summary.rejected_bookings / totalCount) * 100) : 0;

  return (
    <div className="mt-3">
      <Row className="g-3">
        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Total Users (Student and Faculty)</h6>
              <h3>{summary.total_users}</h3>
              <p className="text-muted mb-0">
                {summary.total_resources} resources • {summary.total_bookings} bookings
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Booking Status</h6>
              <Row className="align-items-center">
                <Col xs={7}>
                  <p className="mb-1">Pending: {summary.pending_bookings}</p>
                  <p className="mb-1 text-success">Approved: {summary.approved_bookings}</p>
                  <p className="mb-1 text-danger">Rejected: {summary.rejected_bookings}</p>
                </Col>
                <Col xs={5} className="text-center">
                  {totalCount > 0 ? (
                    <div>
                      <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        margin: '0 auto',
                        backgroundImage: `conic-gradient(#ffc107 0 ${pendingPct}%, #198754 ${pendingPct}% 
                        ${pendingPct + approvedPct}%,
                        #dc3545 ${pendingPct + approvedPct}% 100%)`,
                      }}
                      />
                      <small className="text-muted d-block mt-2">Status share</small>
                    </div>
                  ) : (
                    <small className="text-muted">No bookings yet</small>
                  )}
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Most Requested Resource</h6>
              {mostBooked ? (
                <>
                  <h4>{mostBooked.resource_title}</h4>
                  <p className="text-muted mb-0">{mostBooked.booking_count} approved bookings</p>
                </>
              ) : (
                <p className="text-muted mb-0">No bookings yet.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default StatsSection;
