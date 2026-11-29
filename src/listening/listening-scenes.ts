import classroomLate from '../assets/listening-scenes/classroom-late.jpg';
import restaurantMenu from '../assets/listening-scenes/restaurant-menu.jpg';
import officeFever from '../assets/listening-scenes/office-fever.jpg';
import clinicReschedule from '../assets/listening-scenes/clinic-reschedule.jpg';
import classroomFast from '../assets/listening-scenes/classroom-fast.jpg';
import shopTryon from '../assets/listening-scenes/shop-tryon.jpg';
import officeLeave from '../assets/listening-scenes/office-leave.jpg';
import restaurantCold from '../assets/listening-scenes/restaurant-cold.jpg';
import cafeSeat from '../assets/listening-scenes/cafe-seat.jpg';
import officeSickCoworker from '../assets/listening-scenes/office-sick-coworker.jpg';

const SCENE_URLS:Record<string,string>={
 'classroom-late':classroomLate,
 'restaurant-menu':restaurantMenu,
 'office-fever':officeFever,
 'clinic-reschedule':clinicReschedule,
 'classroom-fast':classroomFast,
 'shop-tryon':shopTryon,
 'office-leave':officeLeave,
 'restaurant-cold':restaurantCold,
 'cafe-seat':cafeSeat,
 'office-sick-coworker':officeSickCoworker,
};

export function listeningSceneUrl(id?:string):string|undefined{
 return id?SCENE_URLS[id]:undefined;
}
