const SINERGIAS = [
    { titulo: "Cúrcuma + Pimenta-do-Reino + Gordura Boa", frasco: "Gold Curcuma Boost", id: "gold-curcuma-boost", texto: "A piperina aumenta em até 2000% a biodisponibilidade da curcumina." },
    { titulo: "Café + Canela + Cacau 100%", frasco: "Cacao Cinnamon Pre-Workout", id: "cacao-cinnamon-preworkout", texto: "Pré-treino natural sem açúcar unindo cafeína e controle glicêmico." },
    { titulo: "Gengibre + Limão + Cúrcuma (Shot Matinal)", frasco: "Morning Shot Citrus & Ginger", id: "morning-shot-citrus", texto: "Ação anti-inflamatória e digestiva sem sobrecarregar com cafeína." }
];

const EVITAR = [
    "Múltiplos estimulantes juntos (Café + Chá Verde + Guaraná): risco de taquicardia e tremores.",
    "Chás termogênicos junto a refeições ricas em ferro: aguarde pelo menos 1 hora após o almoço.",
    "Pimenta vermelha + Gengibre + Alho cru em excesso em jejum: irrita a mucosa gástrica."
];

const BIOATIVOS = [
    { ing: "Pimenta Vermelha / Caiena", ativo: "Capsaicina", efeitos: "Eleva temperatura corporal e oxidação de gorduras.", dose: "Até 1/2 colher de chá/dia.", contra: "Gastrite, úlceras, refluxo e gestantes." },
    { ing: "Pimenta-do-Reino", ativo: "Piperina", efeitos: "Melhora absorção (+2000% na curcumina).", dose: "Moída na hora.", contra: "Gastrite e úlceras." },
    { ing: "Gengibre", ativo: "Gingerol", efeitos: "Anti-inflamatório e acelera digestão.", dose: "2 a 4 g/dia.", contra: "Hipertensos descompensados e anticoagulantes." },
    { ing: "Cúrcuma", ativo: "Curcumina", efeitos: "Antioxidante que apoia o metabolismo lipídico.", dose: "1 a 3 g/dia.", contra: "Cálculos na vesícula e obstrução biliar." }
];

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("lista-sinergias").innerHTML = SINERGIAS.map((s) => `
        <li><strong>${s.titulo}</strong> — ${s.texto}
        <a href="../detalhes/detalhes.html?id=${encodeURIComponent(s.id)}" style="color:var(--cor-primaria); font-weight:600;">[Ver ${s.frasco}]</a></li>
    `).join("");

    document.getElementById("lista-evitar").innerHTML = EVITAR.map((item) => `<li>${item}</li>`).join("");

    document.getElementById("tbody-bioativos").innerHTML = BIOATIVOS.map((b) => `
        <tr>
            <td><strong>${b.ing}</strong></td>
            <td><span class="badge badge-primaria">${b.ativo}</span></td>
            <td>${b.efeitos}</td>
            <td>${b.dose}</td>
            <td>${b.contra}</td>
        </tr>
    `).join("");
});



