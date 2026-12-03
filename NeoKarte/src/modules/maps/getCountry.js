import apiClient from '../apiClient';

export async function getAllCountries() {

    try {
        const response = await apiClient.get('/countries');
        const data = response.data;

        return data;
    } catch (e) {
        console.error('Erro ao ler todos os países: ', e);
        throw e;
    }
}

export async function createCountry(country) {
    try {
        const response = await apiClient.post('/countries', { country });
        return response.data;
    } catch (e) {
        console.error('Erro ao criar país: ', e);
        throw e;
    }
}

export async function updateCountry(id, country) {
    try {
        const response = await apiClient.put(
            `/countries/${encodeURIComponent(id)}`,
            { country }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar país: ', e);
        throw e;
    }
}

export async function deleteCountry(id) {
    try {
        const response = await apiClient.delete(`/countries/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir país: ', e);
        throw e;
    }
}

export async function getCountryById(id) {
    try {
        const response = await apiClient.get(`/countries/${encodeURIComponent(id)}`);
        const data = response.data;

        return data;
    } catch (e) {
        console.error('Erro ao ler país: ', e);
        throw e;
    }
}

export async function getCountryByTag(tag) {
    return getCountryById(tag);
}

export async function getPoliticalEras(countryId) {
    try {
        const response = await apiClient.get(
            `/countries/${encodeURIComponent(countryId)}/political_eras`
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao ler eras políticas do país: ', e);
        throw e;
    }
}

export async function getAllDynasties() {
    try {
        const response = await apiClient.get('/dynasties');
        return response.data;
    } catch (e) {
        console.error('Erro ao ler dinastias: ', e);
        throw e;
    }
}

export async function createDynasty(dynasty) {
    try {
        const response = await apiClient.post('/dynasties', { dynasty });
        return response.data;
    } catch (e) {
        console.error('Erro ao criar dinastia: ', e);
        throw e;
    }
}

export async function updateDynasty(id, dynasty) {
    try {
        const response = await apiClient.put(
            `/dynasties/${encodeURIComponent(id)}`,
            { dynasty }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar dinastia: ', e);
        throw e;
    }
}

export async function deleteDynasty(id) {
    try {
        const response = await apiClient.delete(`/dynasties/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir dinastia: ', e);
        throw e;
    }
}

export async function getAllGovernmentTypes() {
    try {
        const response = await apiClient.get('/government_types');
        return response.data;
    } catch (e) {
        console.error('Erro ao ler tipos de governo: ', e);
        throw e;
    }
}

export async function createGovernmentType(governmentType) {
    try {
        const response = await apiClient.post('/government_types', {
            government_type: governmentType,
        });
        return response.data;
    } catch (e) {
        console.error('Erro ao criar tipo de governo: ', e);
        throw e;
    }
}

export async function updateGovernmentType(id, governmentType) {
    try {
        const response = await apiClient.put(
            `/government_types/${encodeURIComponent(id)}`,
            { government_type: governmentType }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar tipo de governo: ', e);
        throw e;
    }
}

export async function deleteGovernmentType(id) {
    try {
        const response = await apiClient.delete(
            `/government_types/${encodeURIComponent(id)}`
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir tipo de governo: ', e);
        throw e;
    }
}

export async function createPoliticalEra(countryId, politicalEra) {
    try {
        const response = await apiClient.post(
            '/political_eras',
            {
                political_era: {
                    ...politicalEra,
                    country_id: countryId,
                },
            }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao criar era política: ', e);
        throw e;
    }
}

export async function updatePoliticalEra(id, politicalEra) {
    try {
        const response = await apiClient.put(
            `/political_eras/${encodeURIComponent(id)}`,
            { political_era: politicalEra }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar era política: ', e);
        throw e;
    }
}

export async function deletePoliticalEra(id) {
    try {
        const response = await apiClient.delete(
            `/political_eras/${encodeURIComponent(id)}`
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir era política: ', e);
        throw e;
    }
}

export async function createFlag(flag) {
    try {
        const formData = new FormData();
        formData.append('flag[start_date]', flag.start_date);
        formData.append('flag[end_date]', flag.end_date);
        formData.append('flag[political_era_id]', flag.political_era_id);
        formData.append('flag[image]', flag.image);

        const response = await apiClient.post('/flags', formData);
        return response.data;
    } catch (e) {
        console.error('Erro ao criar bandeira: ', e);
        throw e;
    }
}

export async function updateFlag(id, flag) {
    try {
        const formData = new FormData();
        formData.append('flag[start_date]', flag.start_date);
        formData.append('flag[end_date]', flag.end_date);
        formData.append('flag[political_era_id]', flag.political_era_id);
        if (flag.image) {
            formData.append('flag[image]', flag.image);
        }

        const response = await apiClient.put(
            `/flags/${encodeURIComponent(id)}`,
            formData
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar bandeira: ', e);
        throw e;
    }
}

export async function deleteFlag(id) {
    try {
        const response = await apiClient.delete(`/flags/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir bandeira: ', e);
        throw e;
    }
}

export async function createCapital(capital) {
    try {
        const response = await apiClient.post('/capitals', { capital });
        return response.data;
    } catch (e) {
        console.error('Erro ao criar capital: ', e);
        throw e;
    }
}

export async function updateCapital(id, capital) {
    try {
        const response = await apiClient.put(
            `/capitals/${encodeURIComponent(id)}`,
            { capital }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar capital: ', e);
        throw e;
    }
}

export async function deleteCapital(id) {
    try {
        const response = await apiClient.delete(`/capitals/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir capital: ', e);
        throw e;
    }
}

export async function createRuler(ruler) {
    try {
        const response = await apiClient.post('/rulers', { ruler });
        return response.data;
    } catch (e) {
        console.error('Erro ao criar líder: ', e);
        throw e;
    }
}

export async function updateRuler(id, ruler) {
    try {
        const response = await apiClient.put(
            `/rulers/${encodeURIComponent(id)}`,
            { ruler }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar líder: ', e);
        throw e;
    }
}

export async function deleteRuler(id) {
    try {
        const response = await apiClient.delete(`/rulers/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir líder: ', e);
        throw e;
    }
}

export async function createPortrait(portrait) {
    try {
        const formData = new FormData();
        formData.append('portrait[ruler_id]', portrait.ruler_id);
        formData.append('portrait[image]', portrait.image);

        const response = await apiClient.post('/portraits', formData);
        return response.data;
    } catch (e) {
        console.error('Erro ao criar retrato: ', e);
        throw e;
    }
}

export async function updatePortrait(id, portrait) {
    try {
        const formData = new FormData();
        formData.append('portrait[ruler_id]', portrait.ruler_id);
        formData.append('portrait[image]', portrait.image);

        const response = await apiClient.put(
            `/portraits/${encodeURIComponent(id)}`,
            formData
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar retrato: ', e);
        throw e;
    }
}

export async function deletePortrait(id) {
    try {
        const response = await apiClient.delete(`/portraits/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir retrato: ', e);
        throw e;
    }
}

export async function getAllPeople() {
    try {
        const response = await apiClient.get('/people');
        return response.data;
    } catch (e) {
        console.error('Erro ao ler todas as pessoas: ', e);
        throw e;
    }
}

export async function createPerson(person) {
    try {
        const response = await apiClient.post('/people', { person });
        return response.data;
    } catch (e) {
        console.error('Erro ao criar pessoa: ', e);
        throw e;
    }
}

export async function updatePerson(id, person) {
    try {
        const response = await apiClient.put(
            `/people/${encodeURIComponent(id)}`,
            { person }
        );
        return response.data;
    } catch (e) {
        console.error('Erro ao atualizar pessoa: ', e);
        throw e;
    }
}

export async function deletePerson(id) {
    try {
        const response = await apiClient.delete(`/people/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao excluir pessoa: ', e);
        throw e;
    }
}

export async function getDynastyById(id) {
    try {
        const response = await apiClient.get(`/dynasties/${encodeURIComponent(id)}`);
        return response.data;
    } catch (e) {
        console.error('Erro ao ler dinastia: ', e);
        throw e;
    }
}

export async function getPoliticalEra(tag, date) {
    try {
        const countries = await getAllCountries();
        const country = countries?.find((item) => item.tag === tag);

        if (!country) {
            console.error('País não encontrado para o tag: ', tag);
            return;
        }

        const response = await apiClient.get(`/countries/${country.id}/political_eras/show_by_year`, {
            params: { selected_date: date }
        });
        const data = response.data;

        return data;
    } catch (e) {
        console.error('Erro ao ler informações do país: ', e);
        throw e;
    }
}