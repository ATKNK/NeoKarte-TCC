import { useEffect, useState } from 'react';
import Map from '../../components/map/Map';
import SidePanel from '../../components/sidePanel/SidePanel';
import Timeline from '../../components/timeline/Timeline';
import { getPoliticalEra } from '../../modules/maps/getCountry';
import './mainMap.css';

function MainMap() {
    const [year, setYear] = useState(1444);
    const [selectedCountryTag, setSelectedCountryTag] = useState(null);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [countryStatus, setCountryStatus] = useState('idle');
    const [selectedEvent, setSelectedEvent] = useState(null);

    useEffect(() => {
        if (!selectedCountryTag) return undefined;

        let isCurrent = true;
        getPoliticalEra(selectedCountryTag, `${year}-11-11`)
            .then((politicalEras) => {
                if (!isCurrent) return;

                const politicalEra = politicalEras?.[0];
                if (!politicalEra) {
                    setSelectedCountry(null);
                    setCountryStatus('unavailable');
                    return;
                }

                setSelectedCountry({ ...politicalEra, tag: selectedCountryTag });
                setCountryStatus('ready');
            })
            .catch((error) => {
                if (!isCurrent) return;

                console.error('Erro ao atualizar o país selecionado para o ano:', error);
                setSelectedCountry(null);
                setCountryStatus('error');
            });

        return () => {
            isCurrent = false;
        };
    }, [selectedCountryTag, year]);

    function handleCountrySelect(tag) {
        setSelectedCountryTag(tag);
        setSelectedCountry(null);
        setCountryStatus('loading');
        setSelectedEvent(null);
    }

    function handleEventSelect(event) {
        setSelectedCountryTag(null);
        setSelectedCountry(null);
        setCountryStatus('idle');
        setSelectedEvent(event);
    }

    function handleYearChange(newYear) {
        if (newYear === year) return;

        setYear(newYear);
        if (selectedCountryTag) {
            setSelectedCountry(null);
            setCountryStatus('loading');
        }
    }

    return (
        <div className='mainMapMain'>
            <div className='mainMapMap'>
                <Map
                    year={year}
                    onCountrySelect={handleCountrySelect}
                    onEventSelect={handleEventSelect}
                />
                <SidePanel
                    year={year}
                    countryStatus={countryStatus}
                    {...selectedCountry}
                    event={selectedEvent}
                />
            </div>
            <div className='mainMapTimeline'>
                <Timeline onYearChange={handleYearChange}/>
            </div>
        </div>
    )
}

export default MainMap;