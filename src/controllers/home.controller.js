import ReservationCard from "@components/ReservationCard";
import {
  getReservation,
  deleteReservation,
} from "@services/reservation.service";
import { getSession } from "@utils";

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  const user = getSession();

  if (!container || !user) {
    return;
  }

  const reservations = await getReservation();
  const filteredReservations =
    user.role === "admin"
      ? reservations
      : reservations.filter((reservation) => reservation.userId === user.id);

  container.innerHTML = filteredReservations?.length
    ? filteredReservations
        .map((reservation) =>
          ReservationCard(
            reservation,
            user.role === "admin" || reservation.userId === user.id
          )
        )
        .join("")
    : `
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-slate-500">
          No hay reservas disponibles
        </p>
      </div>
      `;

  container.onclick = async (event) => {
    const button = event.target.closest(
      "[data-action='delete-reservation']"
    );

    if (!button) {
      return;
    }

    const reservationId = button.dataset.reservationId;

    if (!reservationId) {
      return;
    }

    const confirmed = confirm(
      "¿Estás seguro que deseas eliminar esta reserva?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteReservation(reservationId);
      await homeController();
      alert("Reserva eliminada correctamente");
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar la reserva");
    }
  };
};
