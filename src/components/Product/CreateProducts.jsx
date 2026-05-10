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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export default function CreateProducts() {
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="text-xl font-semibold">
              Create Product
            </FieldLegend>

            <FieldGroup>
              {/* Product Name */}
              <Field>
                <FieldLabel>Product Name</FieldLabel>
                <Input placeholder="Enter product name" required />
              </Field>

              {/* Price */}
              <Field>
                <FieldLabel>Price</FieldLabel>
                <Input type="number" placeholder="Enter price" required />
              </Field>

              {/* Discount */}
              <Field>
                <FieldLabel>Discount (%)</FieldLabel>
                <Input type="number" placeholder="Enter discount" />
              </Field>

              {/* Stock */}
              <Field>
                <FieldLabel>Stock</FieldLabel>
                <Input type="number" placeholder="Enter stock" />
              </Field>

              {/* Category */}
              <Field>
                <FieldLabel>Category</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="fashion">Fashion</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              {/* Sub Category */}
              <Field>
                <FieldLabel>Sub Category</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select sub category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="mobile">Mobile</SelectItem>
                      <SelectItem value="laptop">Laptop</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              {/* Image */}
              <Field>
                <FieldLabel>Product Image</FieldLabel>
                <Input type="file" />
                <FieldDescription>
                  Upload product image
                </FieldDescription>
              </Field>

              {/* Description */}
              <Field>
                <FieldLabel>Description</FieldLabel>
                <Textarea
                  placeholder="Enter product description"
                  className="resize-none"
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          {/* Buttons */}
          <Field orientation="horizontal">
            <Button type="submit">Create Product</Button>
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}