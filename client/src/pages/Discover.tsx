import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import PetCard from "@/components/PetCard";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";
import { Label } from "@radix-ui/react-label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/Form";

import Navbar from "@/components/Navbar";
import DiscoverHeader from "./DiscoverHeader";

import { samplePets } from "./samplePets"; // adjust path if needed

const filterSchema = z.object({
  type: z.enum(["cat", "dog"]).optional(),
  breed: z.string().optional(),
  gender: z.enum(["male", "female"]).optional(),
  personality: z.string().optional(),
  city: z.string().optional(),
  weight: z.enum(["0-15", "15-30", "30-45", "45+"]).optional(),
  age: z.string().optional(),
  color: z.array(z.string()).optional(),
});

type Filters = z.infer<typeof filterSchema>;

const Discover = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<Array<any>>([]);
  const [type, setType] = useState<"cat" | "dog" | null>(null);

  // Get values from search params
  const typeParam = searchParams.get("type");
  const weightParam = searchParams.get("weight");
  const genderParam = searchParams.get("gender");

  const colorParam = searchParams.get("color");

  // Initialize form safely with type-safe defaults
  const form = useForm<Filters>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      type:
        typeParam === "cat" || typeParam === "dog"
          ? (typeParam as "cat" | "dog")
          : undefined,
      weight:
        weightParam === "0-15" ||
        weightParam === "15-30" ||
        weightParam === "30-45" ||
        weightParam === "45+"
          ? (weightParam as "0-15" | "15-30" | "30-45" | "45+")
          : undefined,
      breed: searchParams.get("breed") || undefined,
      city: searchParams.get("city") || undefined,
      gender:
        genderParam === "male" || genderParam === "female"
          ? (genderParam as "male" | "female")
          : undefined,
      color: colorParam ? colorParam.split("%2C") : [], // ✅ no undefined

      age: searchParams.get("age") || undefined,
      personality: searchParams.get("personality") || undefined,
    },
  });

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_PATH}/api/explore?` + searchParams
        );
        setData(res.data?.data || []);
      } catch (err) {
        console.error("Error fetching pets:", err);
      }

      // using dummy data
      // setData(samplePets);
    };
    getData();
  }, [searchParams]);
 

  const onSubmit = (values: Filters) => {
    const params: Record<string, string> = {};
    Object.entries(values).forEach(([key, val]) => {
      if (val && (Array.isArray(val) ? val.length > 0 : true)) {
        params[key] = Array.isArray(val)
          ? encodeURIComponent(val.join(","))
          : String(val);
      }
    });
    setSearchParams(params);

    // Close sheet after successful submission
    (document.querySelector("#someId") as HTMLElement)?.click();
  };

  const handleClearFilters = () => {
    setSearchParams({});
    form.reset();
    setType(null);
  };

  const catBreeds = [
    "ragdoll",
    "maine-coon",
    "shorthair",
    "persian",
    "siberian",
    "others",
  ];
  const dogBreeds = [
    "bulldog",
    "labrador",
    "german-shepherd",
    "rottweiler",
    "golden-retriever",
    "others",
  ];
  const colors = ["black", "gray", "brown", "white", "others"];
  const cities = ["pune", "kolkata", "banglore", "mumbai", "noida", "others"];
  const weights = ["0-15", "15-30", "30-45", "45+"];

  return (
    <>
      <Navbar />
      <DiscoverHeader />

      <div className="flex h-full w-full justify-center z-10 bg-[#f8fafc]">
        <div className="max-w-7xl w-full p-4">
          <div className="w-full text-center">
            <div className="text-3xl my-8">
              Yay we found {data.length} pets for you
            </div>

            {/* Filters Button */}
            <div className="flex justify-between">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Filters</Button>
                </SheetTrigger>

                <SheetContent side="left" className="z-[2000]">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                      <SheetHeader>
                        <SheetTitle>Apply Filters</SheetTitle>
                        <SheetDescription className="text-left" asChild>
                          <div className="overflow-y-auto max-h-[82vh] mb-3">
                            {/* Animal Type */}
                            <div className="py-4">
                              <h2 className="mb-4 font-semibold text-gray-600">
                                Animal
                              </h2>
                              <FormField
                                name="type"
                                control={form.control}
                                render={({ field }) => (
                                  <FormItem>
                                    <RadioGroup
                                      value={field.value}
                                      onValueChange={(val) => {
                                        field.onChange(val);
                                        setType(val as "cat" | "dog");
                                      }}
                                    >
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="cat" id="cat" />
                                        <Label htmlFor="cat">Cat</Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="dog" id="dog" />
                                        <Label htmlFor="dog">Dog</Label>
                                      </div>
                                    </RadioGroup>
                                  </FormItem>
                                )}
                              />
                            </div>

                            {/* Weight */}
                            <div className="py-4">
                              <h2 className="mb-4 font-semibold text-gray-600">
                                Weight
                              </h2>
                              <FormField
                                name="weight"
                                control={form.control}
                                render={({ field }) => (
                                  <FormItem>
                                    <RadioGroup
                                      value={field.value}
                                      onValueChange={field.onChange}
                                    >
                                      {weights.map((w) => (
                                        <div
                                          key={w}
                                          className="flex items-center space-x-2"
                                        >
                                          <RadioGroupItem value={w} id={w} />
                                          <Label htmlFor={w}>{w} kg</Label>
                                        </div>
                                      ))}
                                    </RadioGroup>
                                  </FormItem>
                                )}
                              />
                            </div>

                            {/* Breed */}
                            {type && (
                              <div className="py-4">
                                <h2 className="mb-4 font-semibold text-gray-600">
                                  Breed
                                </h2>
                                <FormField
                                  name="breed"
                                  control={form.control}
                                  render={({ field }) => (
                                    <FormItem>
                                      <RadioGroup
                                        value={field.value}
                                        onValueChange={field.onChange}
                                      >
                                        {(type === "cat"
                                          ? catBreeds
                                          : dogBreeds
                                        ).map((b) => (
                                          <div
                                            key={b}
                                            className="flex items-center space-x-2"
                                          >
                                            <RadioGroupItem value={b} id={b} />
                                            <Label htmlFor={b}>{b}</Label>
                                          </div>
                                        ))}
                                      </RadioGroup>
                                    </FormItem>
                                  )}
                                />
                              </div>
                            )}

                            {/* City */}
                            <div className="py-4">
                              <h2 className="mb-4 font-semibold text-gray-600">
                                City
                              </h2>
                              <FormField
                                name="city"
                                control={form.control}
                                render={({ field }) => (
                                  <FormItem>
                                    <RadioGroup
                                      value={field.value}
                                      onValueChange={field.onChange}
                                    >
                                      {cities.map((c) => (
                                        <div
                                          key={c}
                                          className="flex items-center space-x-2"
                                        >
                                          <RadioGroupItem value={c} id={c} />
                                          <Label htmlFor={c}>{c}</Label>
                                        </div>
                                      ))}
                                    </RadioGroup>
                                  </FormItem>
                                )}
                              />
                            </div>

                            {/* Color */}
                            <div className="py-4">
                              <h2 className="mb-4 font-semibold text-gray-600">
                                Color
                              </h2>
                              <FormField
                                name="color"
                                control={form.control}
                                render={({ field }) => (
                                  <FormItem>
                                    {colors.map((clr) => (
                                      <div
                                        key={clr}
                                        className="flex items-center space-x-2"
                                      >
                                        <FormControl>
                                          <input
                                            type="checkbox"
                                            checked={field.value?.includes(clr)}
                                            onChange={(e) => {
                                              const checked = e.target.checked;
                                              field.onChange(
                                                checked
                                                  ? [
                                                      ...(field.value || []),
                                                      clr,
                                                    ]
                                                  : field.value?.filter(
                                                      (c) => c !== clr
                                                    )
                                              );
                                            }}
                                          />
                                        </FormControl>
                                        <FormLabel>{clr}</FormLabel>
                                      </div>
                                    ))}
                                  </FormItem>
                                )}
                              />
                            </div>

                            {/* Gender */}
                            <div className="py-4">
                              <h2 className="mb-4 font-semibold text-gray-600">
                                Gender
                              </h2>
                              <FormField
                                name="gender"
                                control={form.control}
                                render={({ field }) => (
                                  <FormItem>
                                    <RadioGroup
                                      value={field.value}
                                      onValueChange={field.onChange}
                                    >
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                          value="male"
                                          id="male"
                                        />
                                        <Label htmlFor="male">Male</Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                          value="female"
                                          id="female"
                                        />
                                        <Label htmlFor="female">Female</Label>
                                      </div>
                                    </RadioGroup>
                                  </FormItem>
                                )}
                              />
                            </div>
                          </div>
                        </SheetDescription>
                      </SheetHeader>

                      <SheetFooter>
                        <Button
                          type="reset"
                          onClick={() => {
                            handleClearFilters();
                            (
                              document.querySelector("#someId") as HTMLElement
                            )?.click();
                          }}
                        >
                          Clear Filters
                        </Button>

                        <Button type="submit">Apply Filters</Button>
                      </SheetFooter>
                    </form>
                  </Form>
                </SheetContent>
              </Sheet>
            </div>

            {/* Pet Cards */}
            <div className="mt-8 flex flex-wrap gap-6 justify-center">
              {data.map((pet) => (
                <Link to={`/pet/${pet.id}`} key={pet.id}>
                  <PetCard
                    name={pet.name}
                    image={pet.Image}
                    gender={pet.gender}
                    location={pet.city}
                    breed={pet.breed}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Discover;
