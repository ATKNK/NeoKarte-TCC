import { useEffect, useState } from 'react';
import {
    createDynasty,
    createGovernmentType,
    deleteDynasty,
    deleteGovernmentType,
    getAllDynasties,
    getAllGovernmentTypes,
    updateDynasty,
    updateGovernmentType,
} from '../../modules/maps/getCountry';
import './dataManager.css';

const EMPTY_FORM = { name: '' };
const DATA_CATEGORIES = {
    dynasties: {
        label: 'Dinastias',
        singular: 'dinastia',
        load: getAllDynasties,
        create: createDynasty,
        update: updateDynasty,
        remove: deleteDynasty,
        success: {
            create: 'Dinastia criada com sucesso.',
            update: 'Dinastia atualizada com sucesso.',
            remove: 'Dinastia excluída com sucesso.',
        },
    },
    governmentTypes: {
        label: 'Tipos de governo',
        singular: 'tipo de governo',
        load: getAllGovernmentTypes,
        create: createGovernmentType,
        update: updateGovernmentType,
        remove: deleteGovernmentType,
        success: {
            create: 'Tipo de governo criado com sucesso.',
            update: 'Tipo de governo atualizado com sucesso.',
            remove: 'Tipo de governo excluído com sucesso.',
        },
    },
};

function getErrorMessage(error) {
    return error?.response?.data?.error
        ?? error?.response?.data?.message
        ?? (error instanceof Error ? error.message : 'Erro desconhecido.');
}

function DataManager() {
    const [categoryKey, setCategoryKey] = useState('dynasties');
    const [records, setRecords] = useState([]);
    const [search, setSearch] = useState('');
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [loadError, setLoadError] = useState('');
    const [actionError, setActionError] = useState('');
    const [success, setSuccess] = useState('');
    const category = DATA_CATEGORIES[categoryKey];

    useEffect(() => {
        let isCurrent = true;

        async function loadRecords() {
            setIsLoading(true);
            setLoadError('');
            try {
                const data = await category.load();
                if (!Array.isArray(data)) {
                    throw new Error(`A resposta do servidor não contém uma lista de ${category.label.toLocaleLowerCase()}.`);
                }
                if (isCurrent) setRecords(data);
            } catch (error) {
                if (isCurrent) setLoadError(getErrorMessage(error));
            } finally {
                if (isCurrent) setIsLoading(false);
            }
        }

        loadRecords();
        return () => {
            isCurrent = false;
        };
    }, [category]);

    const normalizedSearch = search.trim().toLocaleLowerCase();
    const filteredRecords = records.filter((record) =>
        String(record.name ?? '').toLocaleLowerCase().includes(normalizedSearch)
    );

    function resetForm() {
        setForm(EMPTY_FORM);
        setEditingId(null);
        setActionError('');
    }

    function handleCategoryChange(nextCategory) {
        if (nextCategory === categoryKey) return;

        setCategoryKey(nextCategory);
        setSearch('');
        resetForm();
        setSuccess('');
        setActionError('');
    }

    function handleEdit(record) {
        setEditingId(record.id);
        setForm({ name: record.name ?? '' });
        setActionError('');
        setSuccess('');
    }

    async function refreshRecords() {
        const data = await category.load();
        if (!Array.isArray(data)) {
            throw new Error(`A resposta do servidor não contém uma lista de ${category.label.toLocaleLowerCase()}.`);
        }
        setRecords(data);
        setLoadError('');
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setActionError('');
        setSuccess('');

        const name = form.name.trim();
        if (!name) {
            setActionError('O nome é obrigatório.');
            return;
        }

        setIsSaving(true);
        try {
            if (editingId === null) {
                await category.create({ name });
                setSuccess(category.success.create);
            } else {
                await category.update(editingId, { name });
                setSuccess(category.success.update);
            }
            resetForm();
            try {
                await refreshRecords();
            } catch (error) {
                setActionError(`Registro salvo, mas a lista não foi atualizada: ${getErrorMessage(error)}`);
            }
        } catch (error) {
            setActionError(getErrorMessage(error));
        } finally {
            setIsSaving(false);
        }
    }

    async function handleDelete(record) {
        if (!window.confirm(`Deseja excluir "${record.name}"?`)) return;

        setDeletingId(record.id);
        setActionError('');
        setSuccess('');
        try {
            await category.remove(record.id);
            setSuccess(category.success.remove);
            if (editingId === record.id) resetForm();
            try {
                await refreshRecords();
            } catch (error) {
                setActionError(`Registro excluído, mas a lista não foi atualizada: ${getErrorMessage(error)}`);
            }
        } catch (error) {
            setActionError(getErrorMessage(error));
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <main className='dataManagerMain'>
            <h1 className='dataManagerTitle'>Gerenciamento de dados</h1>
            <div className='dataManagerCategories' aria-label='Categorias de dados'>
                {Object.entries(DATA_CATEGORIES).map(([key, item]) => (
                    <button
                        key={key}
                        className='dataManagerCategoryButton'
                        type='button'
                        aria-pressed={categoryKey === key}
                        onClick={() => handleCategoryChange(key)}
                        disabled={isSaving || deletingId !== null}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div className='dataManagerContent'>
                <section className='dataManagerListPanel' aria-label={`${category.label} cadastrados`}>
                    <form className='dataManagerSearch' onSubmit={(event) => event.preventDefault()}>
                        <label htmlFor='dataManagerSearchInput'>Buscar {category.singular}</label>
                        <input
                            id='dataManagerSearchInput'
                            type='search'
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder='Digite um nome'
                        />
                    </form>

                    {isLoading && <p role='status'>Carregando {category.label.toLocaleLowerCase()}...</p>}
                    {loadError && <p className='dataManagerError' role='alert'>Não foi possível carregar: {loadError}</p>}
                    {!isLoading && !loadError && (
                        <ul className='dataManagerList' aria-live='polite'>
                            {filteredRecords.map((record) => (
                                <li className='dataManagerItem' key={record.id}>
                                    <span>{record.name}</span>
                                    <div className='dataManagerActions'>
                                        <button
                                            className='dataManagerButton'
                                            type='button'
                                            onClick={() => handleEdit(record)}
                                            disabled={isSaving || deletingId !== null}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className='dataManagerButton dataManagerDeleteButton'
                                            type='button'
                                            onClick={() => handleDelete(record)}
                                            disabled={isSaving || deletingId !== null}
                                        >
                                            {deletingId === record.id ? 'Excluindo...' : 'Excluir'}
                                        </button>
                                    </div>
                                </li>
                            ))}
                            {filteredRecords.length === 0 && (
                                <li className='dataManagerEmpty'>Nenhum registro encontrado.</li>
                            )}
                        </ul>
                    )}
                </section>

                <section className='dataManagerFormPanel'>
                    <h2>{editingId === null ? `Cadastrar ${category.singular}` : `Editar ${category.singular}`}</h2>
                    <form className='dataManagerForm' onSubmit={handleSubmit}>
                        <label htmlFor='dataManagerName'>Nome:</label>
                        <input
                            id='dataManagerName'
                            type='text'
                            value={form.name}
                            onChange={(event) => setForm({ name: event.target.value })}
                            autoComplete='off'
                            required
                            disabled={isSaving || deletingId !== null}
                        />
                        <button className='dataManagerButton' type='submit' disabled={isSaving || deletingId !== null}>
                            {isSaving ? 'Salvando...' : editingId === null ? 'Cadastrar' : 'Salvar alterações'}
                        </button>
                        {editingId !== null && (
                            <button
                                className='dataManagerButton'
                                type='button'
                                onClick={resetForm}
                                disabled={isSaving || deletingId !== null}
                            >
                                Cancelar edição
                            </button>
                        )}
                        {actionError && <p className='dataManagerError' role='alert'>{actionError}</p>}
                        {success && <p className='dataManagerSuccess' role='status'>{success}</p>}
                    </form>
                </section>
            </div>
        </main>
    );
}

export default DataManager;
