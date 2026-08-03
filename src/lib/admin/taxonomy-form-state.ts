export type TaxonomyActionState<TFields> = {
  status: "idle" | "error";
  message?: string;
  fields: TFields;
};

export type CategoryFormFields = {
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  displayOrder: string;
  isActive: boolean;
};

export type ColorFormFields = {
  name: string;
  slug: string;
  hexCode: string;
  swatchImage: string;
  displayOrder: string;
  isActive: boolean;
};

export function getCategoryFieldsFromFormData(formData: FormData): CategoryFormFields {
  return {
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    description: String(formData.get("description") ?? ""),
    coverImage: String(formData.get("coverImage") ?? ""),
    displayOrder: String(formData.get("displayOrder") ?? "0"),
    isActive: formData.get("isActive") === "on"
  };
}

export function getColorFieldsFromFormData(formData: FormData): ColorFormFields {
  return {
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    hexCode: String(formData.get("hexCode") ?? "#2F4A32"),
    swatchImage: String(formData.get("swatchImage") ?? ""),
    displayOrder: String(formData.get("displayOrder") ?? "0"),
    isActive: formData.get("isActive") === "on"
  };
}

export function createCategoryInitialState(fields?: Partial<CategoryFormFields>): TaxonomyActionState<CategoryFormFields> {
  return {
    status: "idle",
    fields: {
      name: fields?.name ?? "",
      slug: fields?.slug ?? "",
      description: fields?.description ?? "",
      coverImage: fields?.coverImage ?? "",
      displayOrder: fields?.displayOrder ?? "0",
      isActive: fields?.isActive ?? true
    }
  };
}

export function createColorInitialState(fields?: Partial<ColorFormFields>): TaxonomyActionState<ColorFormFields> {
  return {
    status: "idle",
    fields: {
      name: fields?.name ?? "",
      slug: fields?.slug ?? "",
      hexCode: fields?.hexCode ?? "#2F4A32",
      swatchImage: fields?.swatchImage ?? "",
      displayOrder: fields?.displayOrder ?? "0",
      isActive: fields?.isActive ?? true
    }
  };
}
