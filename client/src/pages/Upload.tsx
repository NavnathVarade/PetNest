import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSelector, UseSelector } from "react-redux";
import type { RootState } from "@/redux/types";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/ToggleGroup";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/Form";

import LoadingComponent from "@/components/LoadingComponent";

// Schema
const formSchema = z.object({
  gender: z.enum(["male", "female"]),
  type: z.enum(["cat", "dog"]).optional(),
  breed: z.string().optional(),
  color: z.string().optional(),
  weight: z.enum(["0-15", "15-30", "30-45", "45+"]),
  age: z.coerce.number().min(0).max(10000),
  city: z.string().optional(),
  personality: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const steps = ["Upload", "AI Detect", "Details", "Confirm"];

export default function Upload() {
  const [tab, setTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [showImage, setShowImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [name, setName] = useState("");
  const [data, setData] = useState<FormValues | null>(null);

  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user); // check login state

  useEffect(() => {
    if (!user.isLoading && !user.isAuth) {
      navigate("/login");
    }
  }, [user.isAuth, user.isLoading, navigate]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 0,
    },
  });

  const handleFormSubmit = (values: FormValues) => {
    setData(values);
    setTab((prev) => prev + 1);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => setShowImage(e.target?.result as string);
    reader.readAsDataURL(file);
    setSelectedImage(file);
  };

  const handleAIDetection = async () => {
    try {
      const formData = new FormData();
      if (selectedImage) {
        formData.append("Image", selectedImage);
      }

      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_PATH}/api/detect`,
        formData,
        { withCredentials: true }
      );

      const { type, breed, color } = res.data.data.text;

      form.setValue("type", type || "");
      form.setValue("breed", breed || "");
      form.setValue("color", color || "");

      setTab((prev) => prev + 1);
    } catch (err) {
      console.error("AI Detection failed:", err);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage || !data) return;

    try {
      const formData = new FormData();
      setUploading(true);

      formData.append("name", name);
      Object.entries(data).forEach(([key, value]) =>
        formData.append(key, String(value))
      );
      formData.append("Image", selectedImage);

      await axios.post(
        `${import.meta.env.VITE_BACKEND_PATH}/api/upload-a-pet`,
        formData,
        { withCredentials: true }
      );

      navigate("/discover");
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (tab === 1) handleAIDetection();
  }, [tab]);

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F8F8]">
      {/* Progress Bar */}
      <div className="flex flex-col items-center py-6 px-4 bg-[#1A4B29]">
        <div className="relative w-full max-w-3xl flex items-center">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-green-800 -translate-y-1/2 z-0" />
          <div className="w-full flex justify-between z-10">
            {steps.map((_, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`rounded-full transition-all ${
                    tab > idx
                      ? "w-4 h-4 bg-white border-2 border-green-800"
                      : tab === idx
                      ? "w-6 h-6 bg-green-600 border-4 border-white"
                      : "w-4 h-4 bg-green-300"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between w-full max-w-3xl mt-2 text-white text-xs">
          {steps.map((step, idx) => (
            <span
              key={idx}
              className={tab === idx ? "font-bold" : "opacity-70"}
            >
              {step}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="flex flex-1 flex-col items-center justify-center p-6">
        {tab === 0 && (
          <div className="max-w-xl w-full flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-[#1A4B29]">
              Upload Your Pet’s Picture
            </h1>
            <div
              onClick={() => document.getElementById("fileInput")?.click()}
              className="flex flex-col items-center justify-center border-4 border-dashed border-green-700 rounded-2xl p-12 bg-green-50 hover:bg-green-100 cursor-pointer transition"
            >
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              {showImage ? (
                <img
                  src={showImage}
                  alt="Preview"
                  className="max-w-full max-h-96 rounded-xl"
                />
              ) : (
                <p className="text-lg text-green-900 font-medium">
                  Drag & drop or click to upload
                </p>
              )}
            </div>
            {showImage && (
              <Button
                className="w-full bg-[#1A4B29] text-white rounded-full py-3"
                onClick={() => setTab(1)}
              >
                Continue
              </Button>
            )}
          </div>
        )}

        {tab === 1 && (
          <div className="flex flex-col items-center gap-4">
            <LoadingComponent />
            <p className="text-lg text-[#1A4B29] font-semibold">
              Detecting your pet...
            </p>
          </div>
        )}

        {tab === 2 && (
          <div className="max-w-xl w-full flex flex-col gap-6">
            <h1 className="text-2xl font-bold text-[#1A4B29]">Pet Details</h1>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleFormSubmit)}
                className="flex flex-col gap-4"
              >
                <FormField
                  name="gender"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-semibold text-[#1A4B29]">
                        Gender
                      </label>
                      <FormControl>
                        <ToggleGroup
                          type="single"
                          variant="outline"
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <ToggleGroupItem value="male">Male</ToggleGroupItem>
                          <ToggleGroupItem value="female">
                            Female
                          </ToggleGroupItem>
                        </ToggleGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="type"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-semibold text-[#1A4B29]">
                        Type
                      </label>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="cat">Cat</SelectItem>
                              <SelectItem value="dog">Dog</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {["breed", "color", "city", "personality"].map((key) => (
                  <FormField
                    key={key}
                    name={key as keyof FormValues}
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <label className="text-sm font-semibold text-[#1A4B29]">
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </label>
                        <FormControl>
                          <Input placeholder={key} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}

                <FormField
                  name="weight"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-semibold text-[#1A4B29]">
                        Weight (lbs)
                      </label>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Weight" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="0-15">0-15</SelectItem>
                              <SelectItem value="15-30">15-30</SelectItem>
                              <SelectItem value="30-45">30-45</SelectItem>
                              <SelectItem value="45+">45+</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="age"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <label className="text-sm font-semibold text-[#1A4B29]">
                        Age (months)
                      </label>
                      <FormControl>
                        <Input type="number" placeholder="Age" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full bg-[#1A4B29] text-white rounded-full py-3"
                >
                  Next
                </Button>
              </form>
            </Form>
          </div>
        )}

        {tab === 3 && (
          <div className="max-w-md w-full flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-[#1A4B29]">Name Your Pet</h1>
            <Input
              placeholder="Pet Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button
              onClick={handleUpload}
              disabled={uploading}
              className="w-full bg-[#1A4B29] text-white rounded-full py-3"
            >
              {uploading ? "Uploading..." : "Finish & Upload"}
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}




