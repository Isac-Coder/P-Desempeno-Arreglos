export default function ReservationCard(reservation, canDelete = false) {
  const { id, workspace, date, startHour, endHour, reason, status } = reservation;
    return `
    <article class="rounded border p-4 bg-white shadow-sm">
      <div class="flex justify-between items-start gap-3 mb-3">
        <div>
          <h3 class="font-bold text-lg">${workspace}</h3>
          <p class="text-sm text-slate-500">${date}</p>
        </div>
        ${canDelete ? `
        <button
          type="button"
          class="text-sm text-red-600 hover:text-red-800"
          data-action="delete-reservation"
          data-reservation-id="${id}"
        >Eliminar</button>` : ``}
      </div>
      <div>
        <p>Horario: ${startHour} - ${endHour}</p>
        <p>Motivo: ${reason}</p>
        <p>Estado: <span class="font-semibold">${status}</span></p>
      </div>
    </article>
  `;
}


