import { Schema, model } from "mongoose";

const expedienteSchema = new Schema(
  {
    patient_id: { type: Schema.Types.ObjectId, ref: "Pacientes" },
    diagnosis: { type: String },
    medications: [
      {
        medicineName: { type: String },
      },
    ],
    medicalNotes: { type: String },
  },
  {
    timestamps: true,
    strict: false,
  },
);

export default model("Expedientes", expedienteSchema);
