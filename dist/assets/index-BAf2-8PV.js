(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>{localStorage.setItem(`user`,JSON.stringify(e))},t=()=>JSON.parse(localStorage.getItem(`user`)),n=()=>{localStorage.removeItem(`user`)},r=()=>!!t(),i=`http://localhost:3001`,a=async(e,t={})=>{try{let n=await fetch(`${i}${e}`,{headers:{"Content-Type":`application/json`},...t});if(!n.ok)throw Error(`HTTP Error ${n.status}`);return await n.json()}catch(e){throw console.error(e),e}},o={get:e=>a(e),post:(e,t)=>a(e,{method:`POST`,body:JSON.stringify(t)}),put:(e,t)=>a(e,{method:`PUT`,body:JSON.stringify(t)}),patch:(e,t)=>a(e,{method:`PATCH`,body:JSON.stringify(t)}),delete:e=>a(e,{method:`DELETE`})},s=()=>{let t=document.querySelector(`#loginForm`);t.addEventListener(`submit`,async n=>{n.preventDefault();let r=t.email.value.trim(),i=t.password.value.trim();try{let t=await o.get(`/users?email=${r}&password=${i}`);if(!t.length){alert(`Credenciales incorrectas`);return}e({id:t[0].id,name:t[0].name,role:t[0].role}),b(`/home`)}catch(e){console.error(e),alert(`Error conectando con la API`)}})};function c(){return setTimeout(()=>{s()}),`
    <div class="min-h-screen flex justify-center items-center bg-slate-100">

      <div class="bg-white p-8 rounded-lg shadow w-96">

        <h1 class="text-3xl font-bold mb-5">
          Login
        </h1>

        <form id="loginForm">

          <input
            type="email"
            name="email"
            placeholder="Correo"
            class="border w-full p-2 rounded mb-3"
          >

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            class="border w-full p-2 rounded mb-4"
          >

          <button
            class="bg-blue-600 text-white w-full py-2 rounded"
          >
            Ingresar
          </button>

        </form>

      </div>

    </div>
  `}function l(){return setTimeout(()=>{document.querySelector(`#logoutBtn`)?.addEventListener(`click`,()=>{n(),b(`/`)})}),`
    <aside
      class="w-64 bg-slate-900 text-white h-screen p-5"
    >
      <h2 class="text-2xl font-bold mb-8">
        SPA Base
      </h2>

      <nav class="flex flex-col gap-4">

        <a href="/home" class="px-3 py-1 bg-gray-500 rounded-xl" data-link>
          Home
        </a>

        <a href="/reservas" class="px-3 py-1 bg-gray-500 rounded-xl" data-link>
          Reservas
        </a>

        <button
          id="logoutBtn"
          class="text-left cursor-pointer text-red-400 hover:text-white hover:bg-red-400 px-3 py-1 rounded-xl"
        >
          Cerrar sesión
        </button>

      </nav>

    </aside>
  `}function u(e,t=!1){let{id:n,workspace:r,date:i,startHour:a,endHour:o,reason:s,status:c}=e;return`
    <article class="rounded border p-4 bg-white shadow-sm">
      <div class="flex justify-between items-start gap-3 mb-3">
        <div>
          <h3 class="font-bold text-lg">${r}</h3>
          <p class="text-sm text-slate-500">${i}</p>
        </div>
        ${t?`
        <button
          type="button"
          class="text-sm text-red-600 hover:text-red-800"
          data-action="delete-reservation"
          data-reservation-id="${n}"
        >Eliminar</button>`:``}
      </div>
      <div>
        <p>Horario: ${a} - ${o}</p>
        <p>Motivo: ${s}</p>
        <p>Estado: <span class="font-semibold">${c}</span></p>
      </div>
    </article>
  `}var d=()=>o.get(`/reservations`),f=e=>o.post(`/reservations`,e),p=e=>o.delete(`/reservations/${e}`),m=async()=>{let e=document.querySelector(`#reservationsContainer`),n=t();if(!e||!n)return;let r=await d(),i=n.role===`admin`?r:r.filter(e=>e.userId===n.id);e.innerHTML=i?.length?i.map(e=>u(e,n.role===`admin`||e.userId===n.id)).join(``):`
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-slate-500">
          No hay reservas disponibles
        </p>
      </div>
      `,e.onclick=async e=>{let t=e.target.closest(`[data-action='delete-reservation']`);if(!t)return;let n=t.dataset.reservationId;if(n&&confirm(`¿Estás seguro que deseas eliminar esta reserva?`))try{await p(n),await m(),alert(`Reserva eliminada correctamente`)}catch(e){console.error(e),alert(`No se pudo eliminar la reserva`)}}};function h(){let e=t();return setTimeout(()=>{m()}),`
    <div class="flex">

      ${l()}

      <main class="flex-1 p bg-slate-100 min-h-screen">

        <div class="">

          <h1 class="text-sm font-bold">
            Bienvenido ${e?.name}
          </h1>

          <p class="text-orange-900">
            Rol: ${e?.role}
          </p>

        </div>

        ${e?.role===`admin`?`
              <section
                class="bg-white p-5 rounded-lg shadow mb-6"
              >
                <h2 class="font-bold text-xl mb-2">
                  Panel Administrador
                </h2>

                <p>
                  Puedes visualizar todas las reservas.
                </p>

                <a
                  href="/reservas"
                  data-link
                  class="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Gestionar Reservas
                </a>

              </section>
            `:`
              <section
                class="bg-white p-5 rounded-lg shadow mb-6"
              >
                <h2 class="font-bold text-xl mb-2">
                  Panel Usuario
                </h2>

                <p>
                  Puedes visualizar únicamente tus reservas.
                </p>

                <a
                  href="/reservas"
                  data-link
                  class="mt-3 inline-block bg-green-600 text-white px-4 py-2 rounded"
                >
                  Ver Mis Reservas
                </a>

              </section>
            `}

        <section
          class="bg-white p-5 rounded-lg shadow"
        >

          <div
            class="flex justify-between items-center mb-4"
          >
            <h2 class="font-bold text-xl">
              Reservas
            </h2>

            <span
              class="text-sm text-slate-500"
            >
              ${e?.role===`admin`?`Mostrando todas las reservas`:`Mostrando únicamente tus reservas`}
            </span>
          </div>

          <div
            id="reservationsContainer"
            class="grid gap-4 md:grid-cols-2"
          >
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-emerald-800">
                Cargando reservas ...
              </p>
            </div>
          </div>

        </section>

      </main>

    </div>
  `}function g(){let e=t();return setTimeout(()=>{m();let t=document.querySelector(`#reservationForm`);t?.addEventListener(`submit`,async n=>{n.preventDefault();let r=t.workspace.value.trim(),i=t.date.value,a=t.startHour.value,o=t.endHour.value,s=t.reason.value.trim();if(!r||!i||!a||!o||!s){alert(`Por favor completa todos los campos`);return}try{await f({userId:e.id,workspace:r,date:i,startHour:a,endHour:o,reason:s,status:`pending`}),t.reset(),await m(),alert(`Reserva creada correctamente`)}catch(e){console.error(e),alert(`No se pudo crear la reserva`)}})}),`
    <div class="flex">
      ${l()}

      <main class="flex-1 p bg-slate-100 min-h-screen">
        <div class="mb-6">
          <h1 class="text-2xl font-bold">Mis Reservas</h1>
          <p class="text-slate-600">Aquí puedes ver tus reservas y crear nuevas.</p>
        </div>

        <section class="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div class="bg-white p-5 rounded-lg shadow">
            <div class="flex justify-between items-center mb-4">
              <h2 class="font-bold text-xl">Reservas</h2>
              <span class="text-sm text-slate-500">${e?.role===`admin`?`Todas las reservas`:`Tus reservas`}</span>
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
  `}function _(){return`
    <div class="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4">

      <h1 class="text-8xl font-bold text-slate-800">
        404
      </h1>

      <h2 class="text-2xl font-semibold text-slate-700 mt-4">
        Página no encontrada
      </h2>

      <p class="text-slate-500 mt-2 text-center max-w-md">
        La ruta que intentas visitar no existe o fue movida.
      </p>

      <button
        id="goHome"
        class="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Volver al inicio
      </button>

    </div>
  `}var v={"/":c,"/login":c,"/home":h,"/reservas":g},y=[`/home`,`/reservas`],b=e=>{history.pushState({},``,e),C()},x=()=>{document.querySelectorAll(`a[data-link]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),b(e.getAttribute(`href`))})})},S=()=>{let e=document.querySelector(`#goHome`);e&&e.addEventListener(`click`,()=>{b(`/`)})},C=()=>{let e=document.querySelector(`#app`),t=window.location.pathname;if((t===`/`||t===`/login`)&&r()&&(history.replaceState({},``,`/home`),t=`/home`),y.includes(t)&&!r()){history.replaceState({},``,`/`),e.innerHTML=c();return}e.innerHTML=(v[t]||_)(),setTimeout(()=>{x(),S()})};window.addEventListener(`popstate`,()=>{C()}),document.addEventListener(`DOMContentLoaded`,()=>{C()});