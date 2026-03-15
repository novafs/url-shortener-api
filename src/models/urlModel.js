import Pool from '../config/db.js'


const selectAll = ({ limit, offset, sort, sortby }) => {
    return Pool.query(`SELECT urlAddress, urlTarget, createdAt, updatedAt FROM urls ORDER BY ${sortby} ${sort} LIMIT ${limit} OFFSET ${offset}`)
}

const select = async (urlAddress) => {
    return await Pool.query(`SELECT urlAddress, urlTarget, createdAt, updatedAt FROM urls WHERE urlAddress = $1`, [urlAddress]);
}

const insert = async (data) => {
    const { urlAddress, urlTarget, createdAt } = data
    return await Pool.query(`INSERT INTO urls (urlAddress, urlTarget, createdAt) VALUES ($1, $2, $3)`, [urlAddress, urlTarget, createdAt]);
}

const update = async (data) => {
    const { newUrlAddress, updatedAt, oldUrlAddress } = data
    return await Pool.query(`UPDATE urls SET urlAddress = $1, updatedAt = $2 WHERE urlAddress = $3`, [newUrlAddress, updatedAt, oldUrlAddress]);
}

const deleteData = async (urlAddress) => {
    return await Pool.query(`DELETE FROM urls WHERE urlAddress = $1`, [urlAddress]);
}

const countData = () => {
    return Pool.query(`SELECT count(*) FROM urls`)
}


export {
    selectAll,
    select,
    insert,
    update,
    deleteData,
    countData
}