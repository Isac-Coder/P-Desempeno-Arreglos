import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";
import { createReservation } from "@services/reservation.service";

export default function reservasView() {
  const user = getSession();

  setTimeout(() => {
    homeController();

    const form = document.querySelector("#reservationForm");
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();

      const workspace = form.workspace.value.trim();
      const date = form.date.value;
      const startHour = form.startHour.value;
      const endHour = form.endHour.value;
      const reason = form.reason.value.trim();

      if (!workspace || !date || !startHour || !endHour || !reason) {
        alert("Por favor completa todos los campos");
        return;
      }

      try {
        await createReservation({
          userId: user.id,
          workspace,
          date,
          startHour,
          endHour,
          reason,
          status: "pending",
        });

        form.reset();
        await homeController();
        alert("Reserva creada correctamente");
      } catch (error) {
        console.error(error);
        alert("No se pudo crear la reserva");
      }
    });
  });

  return `
    <div class="flex">
      ${Sidebar()}

      <main class="flex-1 p bg-slate-100 min-h-screen">
        <div class="mb-6">
          <h1 class="text-2xl font-bold">Mis Reservas</h1>
          <p class="text-slate-600">Aquí puedes ver tus reservas y crear nuevas.</p>
        </div>

        <section class="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div class="bg-white p-5 rounded-lg shadow">
            <div class="flex justify-between items-center mb-4">
              <h2 class="font-bold text-xl">Reservas</h2>
              <span class="text-sm text-slate-500">${user?.role === "admin" ? "Todas las reservas" : "Tus reservas"}</span>
            </div>

            <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
              <div class="w-full text-center py-8 col-span-2">
                <p class="text-emerald-800">Cargando reservas ...</p>
              </div>
            </div>
          </div>

          <aside class="bg-white p-5 rounded-lg shadow">
            <h2 class="font-bold text-xl mb-4">Nueva Reserva</h2>
            <form id="reservationForm" class="space-y-4">
              <label class="block">
                <span class="text-sm font-medium text-slate-700">Espacio</span>
                <input type="text" name="workspace" class="mt-1 block w-full rounded border p-2" placeholder="Sala A" />
              </label>

              <label class="block">
                <span class="text-sm font-medium text-slate-700">Fecha</span>
                <input type="date" name="date" class="mt-1 block w-full rounded border p-2" />
              </label>

              <label class="block">
                <span class="text-sm font-medium text-slate-700">Hora inicio</span>
                <input type="time" name="startHour" class="mt-1 block w-full rounded border p-2" />
              </label>

              <label class="block">
                <span class="text-sm font-medium text-slate-700">Hora fin</span>
                <input type="time" name="endHour" class="mt-1 block w-full rounded border p-2" />
              </label>

              <label class="block">
                <span class="text-sm font-medium text-slate-700">Motivo</span>
                <textarea name="reason" rows="3" class="mt-1 block w-full rounded border p-2" placeholder="Reunión de equipo"></textarea>
              </label>

              <button type="submit" class="w-full bg-blue-600 text-white px-4 py-2 rounded">Crear reserva</button>
            </form>
          </aside>
        </section>
      </main>
    </div>
  `;
}