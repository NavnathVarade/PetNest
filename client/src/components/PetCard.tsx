import React from "react";

interface PetCardProps {
  image: string | null;
  name: string | null;
  gender: string | null;
  breed: string | null;
  location: string | null;
}

const PetCard: React.FC<PetCardProps> = ({
  image,
  name,
  gender,
  breed,
  location,
}) => {
  const petName = name?.trim().toUpperCase() || "UNKNOWN";
  const petGender = gender?.trim().toUpperCase() || "MALE";
  const petBreed = breed?.trim().toUpperCase() || "MIXED BREED";
  const petLocation = location?.trim().toUpperCase() || "UNKNOWN";

  return (
    <div
      className="group relative w-60 sm:w-56 h-[300px] rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
    >
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={image || ""}
          alt={`${petName} photo`}
          className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="flex flex-col justify-between px-4 pt-3 pb-4 h-[calc(100%-160px)]">
        <div>
          <h3 className="truncate text-lg font-bold text-gray-800 mb-1" title={petName}>
            {petName}
          </h3>
          <div className="mb-2 flex items-center gap-2 text-xs text-gray-600">
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium tracking-wide">
              {petGender}
            </span>
            <span className="text-gray-400">•</span>
            <span className="truncate" title={petBreed}>{petBreed}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            location_on
          </span>
          <span className="truncate" title={petLocation}>{petLocation}</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(PetCard);
