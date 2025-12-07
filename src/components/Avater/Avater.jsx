import React from 'react';

const Avater = ({ item }) => {


    const { id, image, title, ratingAvg, downloads } = item;

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table table-xs">
                    
                    <tbody>
                        <tr>
                            <th>{id}</th>
                            
                            <td>{title}</td>
                            <td>{ratingAvg}</td>
                            <td>{downloads}</td>
                            <td><div className="w-24 rounded-xl">
                                <img src={image} />
                            </div></td>

                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Avater;