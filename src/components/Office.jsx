import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import LibraryButton from './LibraryButton'

const API_URL = '/api/office'

function Office() {
    const [officeList, setOfficeList] = useState([])
    const [keyword, setKeyword] = useState("")
    const [isFetching, setIsFetching] = useState(true)
    const [notice, setNotice] = useState("")

    useEffect(() => {
        let active = true

        async function loadOffices() {
            setIsFetching(true)
            setNotice("")

            try {
                const response = await axios.get(API_URL + "/all")
                if (active) {
                    setOfficeList(Array.isArray(response.data) ? response.data : response.data ? [response.data] : [])
                }
            } catch {
                if (active) {
                    setNotice("couldn't load offices right now")
                }
            } finally {
                if (active) {
                    setIsFetching(false)
                }
            }
        }

        loadOffices()

        return () => {
            active = false
        }
    }, [])

    const shownOffices = useMemo(() => {
        const term = keyword.trim().toLowerCase()

        if (!term) {
            return officeList
        }

        return officeList.filter(item =>
            String(item.name ?? "").toLowerCase().includes(term) ||
            String(item.officeNumber ?? "").toLowerCase().includes(term)
        )
    }, [officeList, keyword])

    async function removeOffice(office) {
        if (!window.confirm(` ${office.name} (${office.officeNumber})?`)) {
            return
        }

        try {
            await axios.delete(API_URL + "/delete/" + office.id)
            setOfficeList(current => current.filter(item => item.id !== office.id))
        } catch (err) {
            setNotice("Delete failed: " + (err.response?.data?.message || err.message))
        }
    }

    return (
        <div className="office-page">
            <h1>Office Directory</h1>

            <div className="office-search">
                <label htmlFor="OfficeSearchInput">Find an office</label>
                <input
                    id="OfficeSearchInput"
                    type="text"
                    value={keyword}
                    placeholder="Type name or number"
                    onChange={e => setKeyword(e.target.value)}
                />
            </div>

            {isFetching && <p>Loading offices...</p>}
            {notice && <p className="office-error">{notice}</p>}

            {!isFetching && (
                <div className="office-table-wrapper">
                    <table className="office-table">
                        <thead>
                            <tr>
                                <th>Office name</th>
                                <th>Office number</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shownOffices.length === 0 ? (
                                <tr>
                                    <td colSpan="3">No matching offices</td>
                                </tr>
                            ) : (
                                shownOffices.map(office => (
                                    <tr key={office.id}>
                                        <td>{office.name}</td>
                                        <td>{office.officeNumber}</td>
                                        <td className="office-actions">
                                            <LibraryButton
                                                buttonLabel="Remove"
                                                onClickButton={() => removeOffice(office)}
                                            />
                                            <LibraryButton buttonLabel="Update" />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default Office
