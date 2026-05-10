import { useEffect } from "react"
import { useForm } from "react-hook-form"
import axios from "axios"

import { useNavigate, useParams } from "react-router-dom"

import { Button } from "@/components/ui/button"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { toast } from "react-toastify"

const UpdateCategory = () => {

  const { id } = useParams()

  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm()

  // fetch single category
  useEffect(() => {

    const fetchSingleCategory = async () => {

      try {

        const response = await axios.get(
          `http://localhost:3000/api/v1/category/getsinglecategory/${id}`
        )

        const category = response.data.data

        setValue("name", category.name)
        setValue("description", category.description)

      } catch (error) {
        console.log(error)
      }
    }

    fetchSingleCategory()

  }, [id, setValue])

  // update submit
  const onSubmit = async (data) => {

    try {

      const response = await axios.patch(
        `http://localhost:3000/api/v1/category/updatecategory/${id}`,
        data
      )

      console.log(response.data)

      toast.success("Category Updated Successfully ✅")

      navigate("/all-categories")

    } catch (error) {

      console.log(error)

      toast.error(
        error.response?.data?.message || "Something went wrong ❌"
      )
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md">

      <form onSubmit={handleSubmit(onSubmit)}>

        <FieldGroup>

          <FieldSet>

            <FieldLegend className="text-2xl font-semibold mb-2">
              Update Category
            </FieldLegend>

            <FieldDescription className="mb-6">
              Update your category information
            </FieldDescription>

            <FieldGroup>

              {/* Category Name */}
              <Field>

                <FieldLabel>
                  Category Name
                </FieldLabel>

                <Input
                  placeholder="Enter category name"
                  {...register("name", {
                    required: "Category name is required"
                  })}
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}

              </Field>

              {/* Description */}
              <Field>

                <FieldLabel>
                  Description
                </FieldLabel>

                <Textarea
                  placeholder="Enter description"
                  className="resize-none min-h-32"
                  {...register("description", {
                    required: "Description is required"
                  })}
                />

                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}

              </Field>

            </FieldGroup>

          </FieldSet>

          <FieldSeparator />

          <Field orientation="horizontal" className="flex gap-3">

            <Button type="submit">
              Update Category
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/all-categories")}
            >
              Cancel
            </Button>

          </Field>

        </FieldGroup>

      </form>

    </div>
  )
}

export default UpdateCategory