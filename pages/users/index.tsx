import React, { useEffect, useCallback } from "react";
import { Protected } from "../../src/components/Protected";
import { useUsersStore } from "../../src/stores/useUsersStore";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  TextField,
  Paper,
  Box,
  Skeleton,
  Avatar,
  Stack,
} from "@mui/material";
import Link from "next/link";
import debounce from "lodash.debounce";
import Layout from "../../src/components/Layout";

export default function UsersPage() {
  const { list, total, page, limit, loading, fetchUsers } = useUsersStore(
    (s) => ({
      list: s.list,
      total: s.total,
      page: s.page,
      limit: s.limit,
      loading: s.loading,
      fetchUsers: s.fetchUsers,
    }),
  );

  useEffect(() => {
    fetchUsers(page, limit, "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = useCallback(
    debounce((value: string) => {
      fetchUsers(0, limit, value);
    }, 400),
    [fetchUsers, limit],
  );

  const handleChangePage = (_: unknown, newPage: number) => {
    fetchUsers(newPage, limit, "");
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const newLimit = parseInt(event.target.value, 10);
    fetchUsers(0, newLimit, "");
  };

  return (
    <Protected>
      <Layout>
        <Container sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Users
          </Typography>
          <Paper sx={{ p: 2, overflowX: "auto" }}>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <TextField
                placeholder="Search users"
                onChange={(e) => onSearch(e.target.value)}
                fullWidth
              />
            </Box>
            {loading ? (
              <Box sx={{ p: 2 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton
                    key={i}
                    variant="rounded"
                    height={50}
                    sx={{ mb: 1 }}
                  />
                ))}
              </Box>
            ) : list.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Typography variant="h5">No users found</Typography>

                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  Try another search term.
                </Typography>
              </Box>
            ) : (
              <>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Phone</TableCell>
                      <TableCell>Company</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {list.map((u: any) => (
                      <TableRow key={u.id}>
                        <TableCell>
                          <Link
                            href={`/users/${u.id}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                          >
                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                            >
                              <Avatar
                                sx={{
                                  width: 90,
                                  height: 90,
                                  mb: 2,
                                }}
                                src={u.image}
                                alt={`${u.firstName} ${u.lastName}`}
                              />
                              <span>
                                {u.firstName} {u.lastName}
                              </span>
                            </Stack>
                          </Link>
                        </TableCell>

                        <TableCell>{u.email}</TableCell>
                        <TableCell>{u.gender}</TableCell>
                        <TableCell>{u.phone}</TableCell>
                        <TableCell>{u.company?.name}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <TablePagination
                  component="div"
                  count={total}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={limit}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  rowsPerPageOptions={[5, 10, 20]}
                />
              </>
            )}
          </Paper>
        </Container>
      </Layout>
    </Protected>
  );
}
