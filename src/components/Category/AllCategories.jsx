import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AllCategories() {
  const [categories, setCategories] = useState([]);

  const fetchCategory = useCallback(async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/v1/category/getallcategories",
      );

      setCategories(response.data.data);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    const getData = async () => {
      await fetchCategory();
    };

    getData();
  }, [fetchCategory]);

  const handleDelete = async (id) => {

  try {

    await axios.delete(
      `http://localhost:3000/api/v1/category/deletecategory/${id}`
    )

    fetchCategory()

  } catch (error) {
    console.log(error)
  }
}

  return (
    <div className="mx-10 shadow rounded-xl p-4 bg-white">
      <Table>
        <TableCaption>All Categories List</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Sr.</TableHead>

            <TableHead>Name</TableHead>

            <TableHead>Description</TableHead>

            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {categories.map((category, index) => (
            <TableRow key={category._id}>
              <TableCell className="font-medium">{index + 1}</TableCell>

              <TableCell>{category.name}</TableCell>

              <TableCell>{category.description}</TableCell>

              <TableCell>
                <div className="flex justify-end gap-2">
                  <Button asChild>
                    <Link to={`/update-category/${category._id}`}>Edit</Link>
                  </Button>

                  <Button
                    onClick={() => handleDelete(category._id)}
                    className="bg-red-500 hover:bg-red-600"
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
