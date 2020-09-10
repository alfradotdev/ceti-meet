import React, { useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import * as appPropTypes from '../appPropTypes';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import classnames from 'classnames';
import * as settingsActions from '../../actions/settingsActions';
import * as roomActions from '../../actions/roomActions';
import Pag from '@material-ui/lab/Pagination';
const styles = () =>
	({
		show :
		{
			top        : 50,
			transition : 'opacity .5s'
		},
		hide :
		{
			top        : 0,
			transition : 'opacity .5s'
		},
		root : {
			display                     : 'flex',
			alignItems                  : 'flex-end',
			flexWrap                    : 'nowrap',
			color                       : 'white',
			justifyContent              : 'center',
			width                       : 'auto',
			right                       : 0,
			'& .MuiPaginationItem-root' : {
				color  : 'white',
				border : '1px solid rgba(100,100,100,0.8)'
			},
			'&.focus .MuiPaginationItem-root.Mui-selected' : {
				backgroundColor : 'rgba(245, 0, 87, 0.12) !important'
			},
			'&.custom .MuiPaginationItem-root' : {
				color : 'black !important'
			}
		}
	});

const Pagination = (props) =>
{
	const {
		room,
		classes,
		setCurrentPage,
		permanentTopBar,
		custom
	} = props;

	const [ focus, setFocus ] = useState(false);

	const setPaginate = (page) =>
	{
		setCurrentPage(page);
	};

	if (window.peerPaginated <= 1 && room.currentPage > 0)
	{
		setPaginate(0);
	}

	return (
		<React.Fragment>
			{window.peerPaginated > 1 &&
				<div className={classnames(
					classes.root,
					room.toolbarsVisible || permanentTopBar ? classes.show : classes.hide,
					custom ? 'custom' : null,
					focus ? 'focus' : null
				)}
				>
					<Pag
						count={window.peerPaginated}
						variant='outlined'
						shape='rounded'
						color='secondary'
						onFocus={() => setFocus(true)}
						onChange={(event, page) =>
						{
							setPaginate(page - 1);
						}}
					/>
				</div>
			}
		</React.Fragment>
	);
};

Pagination.propTypes =
{
	room            : appPropTypes.Room.isRequired,
	classes         : PropTypes.object.isRequired,
	theme           : PropTypes.object.isRequired,
	setCurrentPage  : PropTypes.func.isRequired,
	permanentTopBar : PropTypes.bool.isRequired,
	custom         	: PropTypes.bool
};

const makeMapStateToProps = () =>
{
	const mapStateToProps = (state) =>
		({
			room            : state.room,
			permanentTopBar : state.settings.permanentTopBar
		});

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
	({
		onToggleHiddenControls : () =>
		{
			dispatch(settingsActions.toggleHiddenControls());
		},
		setCurrentPage : (currentPage) =>
		{
			dispatch(roomActions.setCurrentPage(currentPage));
		}
	});

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.currentPage === next.room.currentPage &&
				prev.room === next.room &&
				prev.peers === next.peers &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar
			);
		}
	}
)(withStyles(styles, { withTheme: true })(Pagination)));
