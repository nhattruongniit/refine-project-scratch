import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { useMany } from "@refinedev/core";
import {
  DateField,
  DeleteButton,
  EditButton,
  List,
  ShowButton,
  useDataGrid,
} from "@refinedev/mui";
import { Autocomplete, Button, ButtonBase, TextField, Typography } from "@mui/material";
import React from "react";

const resumeStatus = [
  { title: 'Pending', value: 'pending' },
  { title: 'Draft', value: 'draft' },
  { title: 'Published', value: 'published' },
  { title: 'Rejected', value: 'rejected' },
  { title: 'Approved', value: 'approved' },
];

export const BlogPostList = () => {
  const [_status, setStatus] = React.useState<string[]>([]);
  const { result, dataGridProps, setFilters } = useDataGrid({
    filters: {
      initial: [
        {
          field: "status",
          operator: "eq",
          value: "published",
        },
      ],
    }
  });

  function handleId(value: number) {
    setFilters([
      {
        field: "id",
        operator: "eq",
        value: value,
      },
    ]);
  }

  const columns = [
    {
      field: "id",
      headerName: "ID",
      type: "number",
      minWidth: 50,
      display: "flex",
      align: "left",
      headerAlign: "left",
      renderCell: function render({ value }) {
        return (
          <Typography variant="body2" fontWeight="bold">
            <Button variant="contained" onClick={() => handleId(value)}>{value}</Button>
          </Typography>
        );
      }
    },
    {
      field: "title",
      headerName: "Title",
      minWidth: 200,
      display: "flex",
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 150,
      display: "flex",
    },
    {
      field: "createdAt",
      headerName: "Created at",
      minWidth: 120,
      display: "flex",
      renderCell: function render({ value }) {
        return <DateField value={value} />;
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      align: "right",
      headerAlign: "right",
      minWidth: 120,
      sortable: false,
      display: "flex",
      renderCell: function render({ row }) {
        return (
          <>
            <EditButton hideText recordItemId={row.id} />
            <ShowButton hideText recordItemId={row.id} />
            <DeleteButton hideText recordItemId={row.id} />
          </>
        );
      },
    },
  ];

  function handleFilter() {
    setFilters([
      {
        field: "status",
        operator: "eq",
        value: _status,
      },
    ]);
  }

  return (
    <div>
      <Autocomplete
        multiple
        id="tags-status"
        options={resumeStatus}
        getOptionLabel={(option) => option?.title}
        onChange={(_, value) => {
          setStatus(value.map(item => item.value));
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Status"
            placeholder="Status"
          />
        )}
      />
      <br />
      <Button variant="contained" onClick={handleFilter}>Filter</Button>

      <br /> <br />

      <DataGrid {...dataGridProps} columns={columns} />
    </div>
  );
};
