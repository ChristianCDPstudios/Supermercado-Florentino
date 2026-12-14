const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const useLocationButton = document.querySelector("#use-location");

useLocationButton?.addEventListener("click", () => {
  if (!navigator.geolocation) {
    window.alert("Seu navegador não suporta localização.");
    return;
  }

  useLocationButton.disabled = true;
  useLocationButton.textContent = "Obtendo localização...";

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      useLocationButton.disabled = false;
      useLocationButton.textContent = "Usar minha localização";
      const destination = "Av. da Saudade, 129, Sen. Salgado Filho, Marília - SP";
      window.open(`https://www.google.com/maps/dir/?api=1&origin=${coords.latitude},${coords.longitude}&destination=${encodeURIComponent(destination)}&travelmode=driving`, "_blank", "noopener");
    },
    () => {
      useLocationButton.disabled = false;
      useLocationButton.textContent = "Usar minha localização";
      window.alert("Não foi possível obter sua localização. Ative o acesso à localização e tente novamente.");
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
  );
});
