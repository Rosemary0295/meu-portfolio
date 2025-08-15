function updateProfileInfo(profileData) {
    const photo = document.getElementById('profile.photo')
    photo.src = profileData.photo
    photo.alt = profileData.name

    const name = document.getElementById('profile.name')
    name.innerText = profileData.name

    const perfil = document.getElementById('profile.perfil')
    perfil.innerText = profileData.perfil

    const local = document.getElementById('profile.local')
    local.innerText = profileData.local

    const phone = document.getElementById('profile.phone')
    phone.innerText = profileData.phone
    phone.href = `tel:${profileData.phone}`

    const email = document.getElementById('profile.email')
    email.innerText = profileData.email
    email.href = `mailto:${profileData.email}`
}

function updateSoftSkills(profileData) {
    const softSkills = document.getElementById('profile.skills.softSkills')
    softSkills.innerHTML = profileData.skills.softSkills.map(skill => `<li>${skill}</li>`).join('')
}

function updateHardSkills(profileData) {
    const hardSkills = document.getElementById('profile.skills.hardSkills')
    hardSkills.innerHTML = profileData.skills.hardSkills.map(skill => `<li><img src="${skill.logo}" alt="${skill.name}" title="${skill.name}"></li>`).join('')
}
function updateRedes(profileData) {
    const redes = document.getElementById('profile.redes')
    redes.innerHTML = profileData.redes.map(project => {
        return `
            <li>
                <h3 ${project.linkedin ? 'class="linkedin"' : ''}>${project.name}</h3>
                
                <a href="${project.url}" target="_blank">${project.url}</a>
            </li>
            
        `
    }).join('')
}

function updateFormacao(profileData) {
    const formacao = document.getElementById('profile.formacao')
    formacao.innerHTML = profileData.formacao.map(formacao => `<li>${formacao}</li>`).join()
}

function updateIdiomas(profileData) {
    const idiomas = document.getElementById('profile.idiomas')
    idiomas.innerHTML = profileData.idiomas.map(idioma => `<li>${idioma}</li>`).join('')
}


(async () => {
    const profileData = await fetchProfileData()
    updateProfileInfo(profileData)
    updateSoftSkills(profileData)
    updateHardSkills(profileData)
    updateRedes(profileData)
    updateFormacao(profileData)
    updateIdiomas(profileData)
    
}) ()