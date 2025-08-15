

async function fetchProfileData() {
    const url = 'https://raw.githubusercontent.com/Rosemary0295/js-developer-portfolio/refs/heads/main/data/profile.json';
    const response = await fetch(url)
    const profileData = await response.json()
    console.log(profileData)
    return profileData
}