import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredDB } from '../utility/addToDB';
import Avater from '../Avater/Avater';

const Installed = () => {

    const [installed, setInstalled] = useState([])
    const data = useLoaderData();


    useEffect(() => {
        const installedApp = getStoredDB();
        const convartedInstalledApp = installedApp.map(id => parseInt(id));
        const installedList = data.filter(app => convartedInstalledApp.includes(app.id))
        setInstalled(installedList);

    }, [data])


    return (
        <div>
            <h2>Total Installed Apps: {installed.length}</h2>
            <table className="table table-lg">
                <thead>
                    <tr>
                        <th>SL</th>
                        
                        <th>App title</th>
                        <th>Rating</th>
                        <th>Downloads</th>
                        <th>Image</th>
                    </tr>
                </thead>
            </table>

            {
                installed.map(a => <Avater key={a.id} item={a}></Avater>

                )
            }
        </div>
    );
};

export default Installed;