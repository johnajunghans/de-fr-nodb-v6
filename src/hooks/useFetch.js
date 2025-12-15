import { db } from '../firebase/config';
import { collection, getDocs} from 'firebase/firestore';
import { useEffect } from 'react';

export default function useFetch(collec) {

    useEffect(() => {
        const ref = collection(db, collec);

        getDocs(ref).then( snapshot => {
            snapshot.docs.forEach( doc => {
                
            })
        })
    }, [])
}
