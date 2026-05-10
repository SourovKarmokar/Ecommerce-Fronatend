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
import { useForm } from "react-hook-form"
import axios from "axios"

import { toast } from "react-toastify"

const CreateCategory = () => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {

    try {

      const response = await axios.post(
        "http://localhost:3000/api/v1/category/createcategory",
        data
      )

      console.log(response.data)

      toast.success("Category Created Successfully ✅")

      reset()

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
              Create Category
            </FieldLegend>

            <FieldDescription className="mb-6">
              Add a new product category for your store
            </FieldDescription>

            <FieldGroup>

              {/* Category Name */}
              <Field>

                <FieldLabel>Category Name</FieldLabel>

                <Input
                  id="name"
                  placeholder="Enter category name"
                  {...register("name", {
                    required: "Category Name is Required"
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

                <FieldLabel>Description</FieldLabel>

                <Textarea
                  {...register("description", {
                    required: "Category Description is required"
                  })}
                  placeholder="Write category description..."
                  id="description"
                  className="resize-none min-h-32"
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

          {/* Buttons */}
          <Field orientation="horizontal" className="flex gap-3">

            <Button type="submit">
              Create Category
            </Button>

            <Button
              variant="outline"
              type="button"
              onClick={() => reset()}
            >
              Cancel
            </Button>

          </Field>

        </FieldGroup>

      </form>

    </div>
  )
}

export default CreateCategory