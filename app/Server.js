// Declaring Server Component //
"use server";


// Importing Packages //


// Export default function for Sending Messages //
export default async function SendMessage (formData) {
    console.log(formData);

    return { status: true, value: "Data not saved in backend" };
}