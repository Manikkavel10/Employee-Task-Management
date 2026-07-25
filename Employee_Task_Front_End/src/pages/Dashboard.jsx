import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Skeleton,
  Button,
  Avatar,
} from '@mui/material';
import {
  Assignment as TaskIcon,
  HourglassBottom as PendingIcon,
  AutorenewRounded as InProgressIcon,
  CheckCircle as CompletedIcon,
  ArrowForward as ArrowIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';

const statusColors = {
  pending: { bg: 'rgba(255, 183, 77, 0.12)', color: '#FFB74D', icon: <PendingIcon /> },
  'in-progress': { bg: 'rgba(64, 196, 255, 0.12)', color: '#40C4FF', icon: <InProgressIcon /> },
  completed: { bg: 'rgba(105, 240, 174, 0.12)', color: '#69F0AE', icon: <CompletedIcon /> },
};

const priorityColors = {
  low: { bg: 'rgba(105, 240, 174, 0.12)', color: '#69F0AE' },
  medium: { bg: 'rgba(255, 183, 77, 0.12)', color: '#FFB74D' },
  high: { bg: 'rgba(255, 82, 82, 0.12)', color: '#FF5252' },
};

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, tasksRes] = await Promise.all([
        API.get('/tasks/stats'),
        API.get('/tasks?limit=5&sortBy=createdAt&sortOrder=desc'),
      ]);
      setStats(statsRes.data.stats);
      setRecentTasks(tasksRes.data.tasks);
    } catch (err) {
      console.error('Dashboard data error:', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Tasks',
      value: stats?.total || 0,
      icon: <TaskIcon sx={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, rgba(0, 191, 166, 0.15) 0%, rgba(0, 191, 166, 0.05) 100%)',
      borderColor: 'rgba(0, 191, 166, 0.3)',
      iconColor: '#00BFA6',
    },
    {
      label: 'Pending',
      value: stats?.pending || 0,
      icon: <PendingIcon sx={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, rgba(255, 183, 77, 0.15) 0%, rgba(255, 183, 77, 0.05) 100%)',
      borderColor: 'rgba(255, 183, 77, 0.3)',
      iconColor: '#FFB74D',
    },
    {
      label: 'In Progress',
      value: stats?.['in-progress'] || 0,
      icon: <InProgressIcon sx={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, rgba(64, 196, 255, 0.15) 0%, rgba(64, 196, 255, 0.05) 100%)',
      borderColor: 'rgba(64, 196, 255, 0.3)',
      iconColor: '#40C4FF',
    },
    {
      label: 'Completed',
      value: stats?.completed || 0,
      icon: <CompletedIcon sx={{ fontSize: 28 }} />,
      gradient: 'linear-gradient(135deg, rgba(105, 240, 174, 0.15) 0%, rgba(105, 240, 174, 0.05) 100%)',
      borderColor: 'rgba(105, 240, 174, 0.3)',
      iconColor: '#69F0AE',
    },
  ];

  return (
    <Box>
      {/* Welcome Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <TrendingIcon sx={{ color: 'primary.main', fontSize: 20 }} />
          <Typography variant="body2" color="primary.main" fontWeight={600}>
            Overview
          </Typography>
        </Box>
        <Typography variant="h4" fontWeight={800}>
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
          Here's what's happening with your tasks today.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card) => (
          <Grid size={{ xs: 6, md: 3 }} key={card.label}>
            {loading ? (
              <Skeleton
                variant="rounded"
                height={140}
                sx={{ borderRadius: 3, bgcolor: 'rgba(255,255,255,0.05)' }}
              />
            ) : (
              <Card
                sx={{
                  background: card.gradient,
                  border: `1px solid ${card.borderColor}`,
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 40px ${card.borderColor}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 2,
                        bgcolor: `${card.borderColor}`,
                        color: card.iconColor,
                        display: 'flex',
                      }}
                    >
                      {card.icon}
                    </Box>
                  </Box>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    sx={{ color: card.iconColor, mb: 0.5 }}
                  >
                    {card.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    {card.label}
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Grid>
        ))}
      </Grid>

      {/* Recent Tasks */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box
            sx={{
              p: 3,
              pb: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Recent Tasks
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Latest task updates
              </Typography>
            </Box>
            <Button
              size="small"
              endIcon={<ArrowIcon />}
              onClick={() => navigate('/tasks')}
              sx={{ color: 'primary.main' }}
            >
              View All
            </Button>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  {isAdmin && <TableCell>Assigned To</TableCell>}
                  <TableCell>Status</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Due Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading
                  ? Array.from({ length: 3 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton /></TableCell>
                        {isAdmin && <TableCell><Skeleton /></TableCell>}
                        <TableCell><Skeleton width={80} /></TableCell>
                        <TableCell><Skeleton width={60} /></TableCell>
                        <TableCell><Skeleton width={90} /></TableCell>
                      </TableRow>
                    ))
                  : recentTasks.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={isAdmin ? 5 : 4} align="center" sx={{ py: 4 }}>
                          <Typography color="text.secondary">No tasks found</Typography>
                        </TableCell>
                      </TableRow>
                    )
                  : recentTasks.map((task) => (
                      <TableRow
                        key={task._id}
                        hover
                        sx={{
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'rgba(0, 191, 166, 0.04)' },
                        }}
                        onClick={() => navigate('/tasks')}
                      >
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {task.title}
                          </Typography>
                        </TableCell>
                        {isAdmin && (
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar
                                sx={{
                                  width: 28,
                                  height: 28,
                                  fontSize: '0.7rem',
                                  bgcolor: 'rgba(124, 77, 255, 0.3)',
                                  color: '#b47cff',
                                }}
                              >
                                {task.assignedTo?.name?.[0]}
                              </Avatar>
                              <Typography variant="body2">
                                {task.assignedTo?.name || 'Unassigned'}
                              </Typography>
                            </Box>
                          </TableCell>
                        )}
                        <TableCell>
                          <Chip
                            label={task.status}
                            size="small"
                            sx={{
                              bgcolor: statusColors[task.status]?.bg,
                              color: statusColors[task.status]?.color,
                              fontWeight: 600,
                              fontSize: '0.7rem',
                              textTransform: 'capitalize',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={task.priority}
                            size="small"
                            sx={{
                              bgcolor: priorityColors[task.priority]?.bg,
                              color: priorityColors[task.priority]?.color,
                              fontWeight: 600,
                              fontSize: '0.7rem',
                              textTransform: 'capitalize',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {task.dueDate
                              ? new Date(task.dueDate).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                })
                              : '—'}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;
